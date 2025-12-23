package com.example.dataformatconverter;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {

    private EditText jsonInput;
    private TextView xmlOutput;
    private Button convertButton;
    private Button aboutButton;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        // Находим элементы
        jsonInput = findViewById(R.id.jsonInput);
        xmlOutput = findViewById(R.id.xmlOutput);
        convertButton = findViewById(R.id.convertButton);
        aboutButton = findViewById(R.id.aboutButton);

        // Кнопка конвертации
        convertButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                String json = jsonInput.getText().toString().trim();
                if (json.isEmpty()) {
                    Toast.makeText(MainActivity.this,
                            "Введите JSON для конвертации",
                            Toast.LENGTH_SHORT).show();
                    return;
                }

                // Простая конвертация JSON → XML
                try {
                    String xml = convertJsonToXml(json);
                    xmlOutput.setText(xml);
                } catch (Exception e) {
                    xmlOutput.setText("Ошибка: " + e.getMessage());
                }
            }
        });

        // Кнопка "Об авторе"
        aboutButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                Intent intent = new Intent(MainActivity.this, AboutActivity.class);
                startActivity(intent);
            }
        });
    }

    private String convertJsonToXml(String json) {
        // Простая имитация конвертации
        // В реальном приложении используйте библиотеки

        // Убираем лишние пробелы и переносы
        String cleanJson = json.replaceAll("\\s+", " ");

        // Заменяем JSON синтаксис на XML-like
        String xml = cleanJson
                .replace("{", "<root>")
                .replace("}", "</root>")
                .replace("\":", ">")
                .replace("\",", "</item>\n<item>")
                .replace("\"", "");

        // Добавляем переносы для читаемости
        xml = xml.replace("><", ">\n<");

        return xml;
    }
}