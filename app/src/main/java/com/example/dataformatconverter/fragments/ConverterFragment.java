package com.example.dataformatconverter.fragments;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import androidx.fragment.app.Fragment;

import com.example.dataformatconverter.R;

public class ConverterFragment extends Fragment {

    private EditText inputEditText;
    private TextView outputTextView;
    private Spinner inputFormatSpinner;
    private Spinner outputFormatSpinner;
    private Button convertButton;

    private String currentInputFormat;
    private String currentOutputFormat;

    public ConverterFragment() {
        // Required empty public constructor
    }

    @Override
    public View onCreateView(LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_converter, container, false);

        // Инициализация UI элементов
        inputEditText = view.findViewById(R.id.inputEditText);
        outputTextView = view.findViewById(R.id.outputTextView);
        inputFormatSpinner = view.findViewById(R.id.inputFormatSpinner);
        outputFormatSpinner = view.findViewById(R.id.outputFormatSpinner);
        convertButton = view.findViewById(R.id.convertButton);

        // Настройка спиннеров
        ArrayAdapter<CharSequence> adapter = ArrayAdapter.createFromResource(
                requireContext(),
                R.array.data_formats,
                android.R.layout.simple_spinner_item
        );
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        inputFormatSpinner.setAdapter(adapter);
        outputFormatSpinner.setAdapter(adapter);

        // Установка значений по умолчанию
        inputFormatSpinner.setSelection(0); // JSON
        outputFormatSpinner.setSelection(1); // XML

        // Обработчик нажатия кнопки
        convertButton.setOnClickListener(v -> convertData());

        return view;
    }

    private void convertData() {
        String input = inputEditText.getText().toString().trim();
        if (input.isEmpty()) {
            Toast.makeText(getContext(), "Введите данные для конвертации", Toast.LENGTH_SHORT).show();
            return;
        }

        // Получаем текущие выбранные форматы
        currentInputFormat = inputFormatSpinner.getSelectedItem().toString();
        currentOutputFormat = outputFormatSpinner.getSelectedItem().toString();

        try {
            String result;

            if (currentInputFormat.equals("JSON") && currentOutputFormat.equals("XML")) {
                // Простая имитация JSON → XML
                result = jsonToXml(input);
            } else if (currentInputFormat.equals("XML") && currentOutputFormat.equals("JSON")) {
                // Простая имитация XML → JSON
                result = xmlToJson(input);
            } else {
                // Одинаковые форматы - просто форматируем
                result = formatInput(input);
            }

            outputTextView.setText(result);

        } catch (Exception e) {
            outputTextView.setText("Ошибка: " + e.getMessage());
        }
    }

    private String jsonToXml(String json) {
        try {
            // Простая имитация конвертации JSON в XML
            // В реальном приложении используйте библиотеку типа Jackson или Gson
            return json.replace("{", "<root>")
                    .replace("}", "</root>")
                    .replace("\"", "")
                    .replace(":", ">")
                    .replace(",", "\n");
        } catch (Exception e) {
            return "Ошибка конвертации JSON в XML";
        }
    }

    private String xmlToJson(String xml) {
        try {
            // Простая имитация конвертации XML в JSON
            // В реальном приложении используйте библиотеку
            return xml.replace("<root>", "{")
                    .replace("</root>", "}")
                    .replace(">", "\": \"")
                    .replace("\n", "\",\n\"");
        } catch (Exception e) {
            return "Ошибка конвертации XML в JSON";
        }
    }

    private String formatInput(String input) {
        // Простое форматирование для одинаковых форматов
        return input.replace(",", ",\n    ")
                .replace("{", "{\n    ")
                .replace("}", "\n}");
    }
}