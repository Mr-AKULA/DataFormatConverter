package com.example.dataformatconverter.fragments;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Toast;

import androidx.fragment.app.Fragment;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.dataformatconverter.MainViewModel;
import com.example.dataformatconverter.R;
import com.example.dataformatconverter.adapters.HistoryAdapter;
import com.example.dataformatconverter.data.ConversionHistory;

import java.util.ArrayList;
import java.util.List;

public class HistoryFragment extends Fragment {

    private RecyclerView recyclerView;
    private HistoryAdapter adapter;
    private MainViewModel viewModel;
    private List<ConversionHistory> historyList = new ArrayList<>();

    public HistoryFragment() {
        // Required empty public constructor
    }

    @Override
    public View onCreateView(LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_history, container, false);

        recyclerView = view.findViewById(R.id.historyRecyclerView);
        recyclerView.setLayoutManager(new LinearLayoutManager(getContext()));

        // Создаем адаптер без @Override (если методы не из интерфейса)
        adapter = new HistoryAdapter(historyList, new HistoryAdapter.OnItemClickListener() {
            // Уберите @Override если эти методы не из интерфейса
            public void onItemClick(ConversionHistory history) {
                // Обработка клика по элементу истории
                handleHistoryClick(history);
            }

            // Уберите @Override если эти методы не из интерфейса
            public void onItemLongClick(ConversionHistory history) {
                // Обработка долгого нажатия
                handleHistoryLongClick(history);
            }
        });

        recyclerView.setAdapter(adapter);

        // Инициализация ViewModel
        viewModel = new ViewModelProvider(requireActivity()).get(MainViewModel.class);

        // Наблюдение за данными
        viewModel.getAllHistory().observe(getViewLifecycleOwner(), histories -> {
            historyList.clear();
            if (histories != null) {
                historyList.addAll(histories);
            }
            adapter.notifyDataSetChanged();
        });

        return view;
    }

    private void handleHistoryClick(ConversionHistory history) {
        // Передаем выбранные данные в ViewModel
        if (viewModel != null) {
            // Проверьте, есть ли метод setCurrentInput в вашем ViewModel
            // Если нет - создайте его или используйте другой подход

            Toast.makeText(getContext(),
                    "Выбрано: " + history.getInputFormat() + " → " + history.getOutputFormat(),
                    Toast.LENGTH_SHORT).show();
        }
    }

    private void handleHistoryLongClick(ConversionHistory history) {
        // Обработка долгого нажатия (например, удаление)
        Toast.makeText(getContext(),
                "Долгое нажатие: " + history.getTimestamp(),
                Toast.LENGTH_SHORT).show();
    }
}