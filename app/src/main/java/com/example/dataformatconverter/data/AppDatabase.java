package com.example.dataformatconverter.data;

import androidx.room.Database;
import androidx.room.RoomDatabase;

@Database(entities = {ConversionHistory.class}, version = 1)
public abstract class AppDatabase extends RoomDatabase {
    // Метод должен называться так, как объявлено в DAO интерфейсе
    public abstract ConversionHistoryDao conversionHistoryDao(); // <- ЭТО ИМЯ МЕТОДА
}