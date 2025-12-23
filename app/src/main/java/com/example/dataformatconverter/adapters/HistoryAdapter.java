package com.example.dataformatconverter.adapters;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageButton;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.example.dataformatconverter.R;
import com.example.dataformatconverter.data.ConversionHistory;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class HistoryAdapter extends RecyclerView.Adapter<HistoryAdapter.ViewHolder> {

    private Context context;
    private List<ConversionHistory> historyList;
    private OnItemClickListener itemClickListener;
    private OnDeleteClickListener deleteClickListener;

    public interface OnItemClickListener {
        void onItemClick(ConversionHistory history);
    }

    public interface OnDeleteClickListener {
        void onDeleteClick(ConversionHistory history);
    }

    public HistoryAdapter(Context context, OnItemClickListener itemClickListener,
                          OnDeleteClickListener deleteClickListener) {
        this.context = context;
        this.historyList = new ArrayList<>();
        this.itemClickListener = itemClickListener;
        this.deleteClickListener = deleteClickListener;
    }

    public void setHistoryList(List<ConversionHistory> historyList) {
        this.historyList = historyList;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
                .inflate(R.layout.item_history, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ViewHolder holder, int position) {
        ConversionHistory history = historyList.get(position);
        SimpleDateFormat sdf = new SimpleDateFormat("dd.MM.yyyy HH:mm", Locale.getDefault());

        holder.formatTextView.setText(history.getInputFormat() + " → " + history.getOutputFormat());
        holder.inputTextView.setText(history.getInputText());
        holder.outputTextView.setText(history.getOutputText());
        holder.timestampTextView.setText(sdf.format(history.getTimestamp()));

        holder.itemView.setOnClickListener(v -> {
            if (itemClickListener != null) {
                itemClickListener.onItemClick(history);
            }
        });

        holder.deleteButton.setOnClickListener(v -> {
            if (deleteClickListener != null) {
                deleteClickListener.onDeleteClick(history);
            }
        });
    }

    @Override
    public int getItemCount() {
        return historyList.size();
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView formatTextView;
        TextView inputTextView;
        TextView outputTextView;
        TextView timestampTextView;
        ImageButton deleteButton;

        public ViewHolder(@NonNull View itemView) {
            super(itemView);
            formatTextView = itemView.findViewById(R.id.formatTextView);
            inputTextView = itemView.findViewById(R.id.inputTextView);
            outputTextView = itemView.findViewById(R.id.outputTextView);
            timestampTextView = itemView.findViewById(R.id.timestampTextView);
            deleteButton = itemView.findViewById(R.id.deleteButton);
        }
    }
}