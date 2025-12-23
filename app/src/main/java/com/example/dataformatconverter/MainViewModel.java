package com.example.dataformatconverter;

import android.app.Application;
import androidx.lifecycle.AndroidViewModel;
import androidx.lifecycle.LiveData;
import androidx.lifecycle.MutableLiveData;
import com.example.dataformatconverter.data.AppDatabase;
import com.example.dataformatconverter.data.ConversionHistory;
import com.example.dataformatconverter.data.ConversionHistoryDao;
import java.util.List;

public class MainViewModel extends AndroidViewModel {
    private ConversionHistoryDao historyDao;
    private LiveData<List<ConversionHistory>> allHistory;

    // LiveData для хранения выбранной истории
    private MutableLiveData<ConversionHistory> selectedHistory = new MutableLiveData<>();
    private MutableLiveData<String> currentInput = new MutableLiveData<>();

    public MainViewModel(Application application) {
        super(application);

        AppDatabase db = AppDatabase.getDatabase(application);
        historyDao = db.conversionHistoryDao();
        allHistory = historyDao.getAll();
    }

    public LiveData<List<ConversionHistory>> getAllHistory() {
        return allHistory;
    }

    // Методы для работы с выбранной историей
    public LiveData<ConversionHistory> getSelectedHistory() {
        return selectedHistory;
    }

    public void setSelectedHistory(ConversionHistory history) {
        selectedHistory.setValue(history);
    }

    // Методы для текущего ввода
    public LiveData<String> getCurrentInput() {
        return currentInput;
    }

    public void setCurrentInput(String input) {
        currentInput.setValue(input);
    }

    public void insert(ConversionHistory history) {
        AppDatabase.databaseWriteExecutor.execute(() -> {
            historyDao.insert(history);
        });
    }

    public void deleteAll() {
        AppDatabase.databaseWriteExecutor.execute(() -> {
            historyDao.deleteAll();
        });
    }
}