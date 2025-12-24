export function validateJson(text: string): { valid: boolean; error?: string } {
  if (!text.trim()) {
    return { valid: false, error: "Empty input" }
  }

  try {
    JSON.parse(text)
    return { valid: true }
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid JSON",
    }
  }
}

export function validateXml(text: string): { valid: boolean; error?: string } {
  if (!text.trim()) {
    return { valid: false, error: "Empty input" }
  }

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

    return { valid: true }
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid XML",
    }
  }
}

export function convertJsonToXml(jsonText: string): string {
  const json = JSON.parse(jsonText)

  function buildXml(obj: any, rootName = "root"): string {
    if (obj === null) return `<${rootName} />`
    if (typeof obj !== "object") return `<${rootName}>${escapeXml(String(obj))}</${rootName}>`

    if (Array.isArray(obj)) {
      return obj.map((item) => buildXml(item, "item")).join("\n")
    }

    let xml = `<${rootName}>`
    for (const [key, value] of Object.entries(obj)) {
      if (value === null) {
        xml += `<${key} />`
      } else if (typeof value === "object") {
        if (Array.isArray(value)) {
          xml += `<${key}>${value.map((item) => buildXml(item, "item")).join("")}</${key}>`
        } else {
          xml += buildXml(value, key)
        }
      } else {
        xml += `<${key}>${escapeXml(String(value))}</${key}>`
      }
    }
    xml += `</${rootName}>`
    return xml
  }

  const xml = buildXml(json)
  return formatXml(`<?xml version="1.0" encoding="UTF-8"?>\n${xml}`)
}

export function convertXmlToJson(xmlText: string): string {
  const parser = new DOMParser()
  const xmlDoc = parser.parseFromString(xmlText, "text/xml")

  function xmlToJson(node: Element | Document): any {
    if (node.nodeType === Node.DOCUMENT_NODE) {
      return xmlToJson((node as Document).documentElement)
    }

    const obj: any = {}

    // Handle attributes
    if (node.attributes && node.attributes.length > 0) {
      obj["@attributes"] = {}
      for (let i = 0; i < node.attributes.length; i++) {
        const attr = node.attributes[i]
        obj["@attributes"][attr.name] = attr.value
      }
    }

    // Handle child nodes
    if (node.hasChildNodes()) {
      for (let i = 0; i < node.childNodes.length; i++) {
        const child = node.childNodes[i]

        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent?.trim()
          if (text) {
            return Object.keys(obj).length === 0 ? text : { ...obj, "#text": text }
          }
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const childElement = child as Element
          const childName = childElement.nodeName
          const childValue = xmlToJson(childElement)

          if (obj[childName]) {
            if (!Array.isArray(obj[childName])) {
              obj[childName] = [obj[childName]]
            }
            obj[childName].push(childValue)
          } else {
            obj[childName] = childValue
          }
        }
      }
    }

    return obj
  }

  const json = xmlToJson(xmlDoc)
  return formatJson(JSON.stringify(json))
}

export function formatJson(jsonText: string): string {
  const json = JSON.parse(jsonText)
  return JSON.stringify(json, null, 2)
}

export function formatXml(xmlText: string): string {
  let formatted = ""
  let indent = 0

  xmlText.split(/>\s*</).forEach((node) => {
    if (node.match(/^\/\w/)) indent--
    formatted += "  ".repeat(indent) + "<" + node + ">\n"
    if (node.match(/^<?\w[^>]*[^/]$/)) indent++
  })

  return formatted.substring(1, formatted.length - 2)
}

export function minifyJson(jsonText: string): string {
  const json = JSON.parse(jsonText)
  return JSON.stringify(json)
}

export function minifyXml(xmlText: string): string {
  return xmlText.replace(/>\s+</g, "><").trim()
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}
