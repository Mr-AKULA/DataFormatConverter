package com.example.dataformatconverter.data;

import androidx.room.Entity;
import androidx.room.PrimaryKey;
import androidx.room.TypeConverters;
import java.util.Date;

@Entity(tableName = "conversion_history")
public class ConversionHistory {
    @PrimaryKey(autoGenerate = true)
    public int id;

    public String inputFormat;
    public String outputFormat;
    public String inputText;
    public String outputText;

    @TypeConverters({DateConverter.class})
    public Date timestamp;

    // Конструктор без id (Room генерирует его автоматически)
    public ConversionHistory(String inputFormat, String outputFormat,
                             String inputText, String outputText) {
        this.inputFormat = inputFormat;
        this.outputFormat = outputFormat;
        this.inputText = inputText;
        this.outputText = outputText;
        this.timestamp = new Date();
    }

    // Пустой конструктор для Room
    public ConversionHistory() {}

    // Геттеры и сеттеры
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getInputFormat() { return inputFormat; }
    public void setInputFormat(String inputFormat) { this.inputFormat = inputFormat; }

    public String getOutputFormat() { return outputFormat; }
    public void setOutputFormat(String outputFormat) { this.outputFormat = outputFormat; }

    public String getInputText() { return inputText; }
    public void setInputText(String inputText) { this.inputText = inputText; }

    public String getOutputText() { return outputText; }
    public void setOutputText(String outputText) { this.outputText = outputText; }

    public Date getTimestamp() { return timestamp; }
    public void setTimestamp(Date timestamp) { this.timestamp = timestamp; }
}