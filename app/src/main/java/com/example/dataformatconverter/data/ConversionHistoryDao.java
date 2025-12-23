package com.example.dataformatconverter.data;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.Query;
import java.util.List;

@Dao
public interface ConversionHistoryDao {
    @Insert
    void insert(ConversionHistory history);

    @Query("SELECT * FROM conversion_history ORDER BY timestamp DESC")
    List<ConversionHistory> getAll();

    @Query("DELETE FROM conversion_history")
    void deleteAll();
}