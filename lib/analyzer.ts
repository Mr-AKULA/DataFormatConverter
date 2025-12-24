export interface StructureAnalysis {
  valid: boolean
  error?: string
  stats?: {
    nodeCount: number
    depth: number
    arrayCount: number
    objectCount: number
  }
  tree?: any
}

export function analyzeStructure(text: string, format: "json" | "xml"): StructureAnalysis {
  if (!text.trim()) {
    return { valid: false, error: "Empty input" }
  }

  if (format === "json") {
    return analyzeJson(text)
  } else {
    return analyzeXml(text)
  }
}

function analyzeJson(text: string): StructureAnalysis {
  try {
    const json = JSON.parse(text)

    let nodeCount = 0
    let maxDepth = 0
    let arrayCount = 0
    let objectCount = 0

    function analyze(obj: any, depth = 0) {
      nodeCount++
      maxDepth = Math.max(maxDepth, depth)

      if (Array.isArray(obj)) {
        arrayCount++
        obj.forEach((item) => analyze(item, depth + 1))
      } else if (obj !== null && typeof obj === "object") {
        objectCount++
        Object.values(obj).forEach((value) => analyze(value, depth + 1))
      }
    }

    analyze(json)

    return {
      valid: true,
      stats: {
        nodeCount,
        depth: maxDepth,
        arrayCount,
        objectCount,
      },
      tree: json,
    }
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid JSON",
    }
  }
}

function analyzeXml(text: string): StructureAnalysis {
  try {
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(text, "text/xml")
    const parseError = xmlDoc.querySelector("parsererror")

    if (parseError) {
      return {
        valid: false,
        error: parseError.textContent || "Invalid XML",
      }
    }

    let nodeCount = 0
    let maxDepth = 0
    const arrayCount = 0
    let objectCount = 0

    function analyze(node: Node, depth = 0): any {
      nodeCount++
      maxDepth = Math.max(maxDepth, depth)

      if (node.nodeType === Node.ELEMENT_NODE) {
        objectCount++
        const element = node as Element
        const result: any = {
          tag: element.nodeName,
        }

        if (element.attributes.length > 0) {
          result.attributes = {}
          for (let i = 0; i < element.attributes.length; i++) {
            const attr = element.attributes[i]
            result.attributes[attr.name] = attr.value
          }
        }

        if (element.childNodes.length > 0) {
          result.children = []
          for (let i = 0; i < element.childNodes.length; i++) {
            const child = element.childNodes[i]
            if (child.nodeType === Node.ELEMENT_NODE || child.nodeType === Node.TEXT_NODE) {
              const childResult = analyze(child, depth + 1)
              if (childResult) result.children.push(childResult)
            }
          }
        }

        return result
      } else if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent?.trim()
        return text ? { text } : null
      }

      return null
    }

    const tree = analyze(xmlDoc.documentElement)

    return {
      valid: true,
      stats: {
        nodeCount,
        depth: maxDepth,
        arrayCount,
        objectCount,
      },
      tree,
    }
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid XML",
    }
  }
}
