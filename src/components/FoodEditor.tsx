import { useState } from 'react';
import { Food, Location, Type } from '../types';
import './FoodEditor.css';

interface FoodEditorProps {
  foods: Food[];
  onFoodsChange: (foods: Food[]) => void;
}

export const FoodEditor = ({ foods, onFoodsChange }: FoodEditorProps) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Food>({ title: '', location: Location.HEGAS, type: Type.PIZZA });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFood, setNewFood] = useState<Food>({ title: '', location: Location.HEGAS, type: Type.PIZZA });

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditForm({ ...foods[index] });
  };

  const handleSaveEdit = () => {
    if (editingIndex === null) return;
    const updated = [...foods];
    updated[editingIndex] = editForm;
    onFoodsChange(updated);
    setEditingIndex(null);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
  };

  const handleDelete = (index: number) => {
    if (confirm('Are you sure you want to delete this food item?')) {
      const updated = foods.filter((_, i) => i !== index);
      onFoodsChange(updated);
    }
  };

  const handleAdd = () => {
    if (newFood.title.trim()) {
      onFoodsChange([...foods, newFood]);
      setNewFood({ title: '', location: Location.HEGAS, type: Type.PIZZA });
      setShowAddForm(false);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(foods, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'foods.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          if (Array.isArray(imported)) {
            onFoodsChange(imported);
          }
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="food-editor">
      <div className="editor-header">
        <h2>Food Editor</h2>
        <div className="editor-actions">
          <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
            {showAddForm ? 'Cancel' : '+ Add Food'}
          </button>
          <button onClick={handleExport} className="export-button">
            Export JSON
          </button>
          <label className="import-button">
            Import JSON
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      {showAddForm && (
        <div className="add-form">
          <input
            type="text"
            placeholder="Food title"
            value={newFood.title}
            onChange={(e) => setNewFood({ ...newFood, title: e.target.value })}
          />
          <select
            value={newFood.location}
            onChange={(e) => setNewFood({ ...newFood, location: e.target.value as Location })}
          >
            {Object.values(Location).map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <select
            value={newFood.type}
            onChange={(e) => setNewFood({ ...newFood, type: e.target.value as Type })}
          >
            {Object.values(Type).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <button onClick={handleAdd}>Add</button>
        </div>
      )}

      <div className="food-list">
        {foods.map((food, index) => (
          <div key={index} className="food-item">
            {editingIndex === index ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                />
                <select
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value as Location })}
                >
                  {Object.values(Location).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <select
                  value={editForm.type}
                  onChange={(e) => setEditForm({ ...editForm, type: e.target.value as Type })}
                >
                  {Object.values(Type).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <div className="edit-actions">
                  <button onClick={handleSaveEdit}>Save</button>
                  <button onClick={handleCancelEdit}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div className="food-info">
                  <strong>{food.title}</strong>
                  <span className="location">{food.location}</span>
                  <span className="type">{food.type}</span>
                </div>
                <div className="food-actions">
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)} className="delete-button">
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {foods.length === 0 && (
        <div className="empty-state">
          <p>No food items yet. Add some to get started!</p>
        </div>
      )}
    </div>
  );
};

