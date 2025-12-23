package com.example.dataformatconverter;

import androidx.annotation.NonNull;
import androidx.fragment.app.Fragment;
import androidx.fragment.app.FragmentActivity;
import androidx.viewpager2.adapter.FragmentStateAdapter;

public class TabsPagerAdapter extends FragmentStateAdapter {

    public TabsPagerAdapter(@NonNull FragmentActivity fragmentActivity) {
        super(fragmentActivity);
    }

    @NonNull
    @Override
    public Fragment createFragment(int position) {
        switch (position) {
            case 0: return new ConverterFragment();
            case 1: return new ValidatorFragment();
            case 2: return new AnalyzerFragment();
            case 3: return new HistoryFragment();
            default: return new ConverterFragment();
        }
    }

    @Override
    public int getItemCount() {
        return 4;
    }

    public String getTitle(int position) {
        switch (position) {
            case 0: return "Конвертер";
            case 1: return "Валидатор";
            case 2: return "Анализатор";
            case 3: return "История";
            default: return "";
        }
    }
}