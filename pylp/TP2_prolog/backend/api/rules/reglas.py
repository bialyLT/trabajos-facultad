import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.preprocessing import OneHotEncoder

# Global variables to cache the model and encoder
CURRENT_MODEL = None
CURRENT_ENCODER = None
FEATURE_NAMES = None
X_COLUMNS = None
UNIQUE_VALUES = None

def train_and_get_rules():
    global CURRENT_MODEL, CURRENT_ENCODER, FEATURE_NAMES, X_COLUMNS, UNIQUE_VALUES

    # 1. Cargar datos
    import os
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, 'mushrooms.csv')
    df = pd.read_csv(csv_path)

    # 2. Eliminar columna sin variabilidad
    df = df.drop(columns=['veil-type'])

    # 3. Variables predictoras y objetivo
    X = df.drop(columns=['class'])
    y = df['class']
    
    X_COLUMNS = X.columns.tolist()
    
    # Get unique values for UI
    UNIQUE_VALUES = {col: X[col].unique().tolist() for col in X.columns}

    # 4. Convertir variables categóricas a numéricas (encoding)
    # Usamos OneHotEncoder para poder reproducir la transformación en predicciones
    CURRENT_ENCODER = OneHotEncoder(sparse_output=False, handle_unknown='ignore')
    X_encoded_array = CURRENT_ENCODER.fit_transform(X)
    FEATURE_NAMES = CURRENT_ENCODER.get_feature_names_out(X.columns)
    X_encoded = pd.DataFrame(X_encoded_array, columns=FEATURE_NAMES)

    # 5. Dividir en train/test
    X_train, X_test, y_train, y_test = train_test_split(
        X_encoded, y, test_size=0.3, random_state=42, stratify=y)

    # 6. Entrenar árboles con distintos parámetros y evaluar
    params = {
        'max_depth': [3, 5, 7, 10],
        'criterion': ['gini', 'entropy'],
        'min_samples_leaf': [1, 5, 10]
    }

    best_acc = 0
    best_model = None
    best_params = {}

    for depth in params['max_depth']:
        for crit in params['criterion']:
            for min_samples in params['min_samples_leaf']:
                clf = DecisionTreeClassifier(
                    max_depth=depth,
                    criterion=crit,
                    min_samples_leaf=min_samples,
                    random_state=42
                )
                clf.fit(X_train, y_train)
                y_pred = clf.predict(X_test)
                acc = accuracy_score(y_test, y_pred)

                if acc > best_acc:
                    best_acc = acc
                    best_model = clf
                    best_params = {'max_depth': depth, 'criterion': crit, 'min_samples_leaf': min_samples}

    CURRENT_MODEL = best_model

    # 7. Extraer reglas de árbol en texto legible
    rules = export_text(best_model, feature_names=FEATURE_NAMES.tolist())
    
    # 8. Métricas adicionales
    y_pred_best = best_model.predict(X_test)
    cm = confusion_matrix(y_test, y_pred_best)

    # (Make sure friendly labels are available before computing importances)
    column_mappings = {
        'cap-shape': 'Forma del sombrero',
        'cap-surface': 'Superficie del sombrero',
        'cap-color': 'Color del sombrero',
        'bruises': 'Magulladuras',
        'odor': 'Olor',
        'gill-attachment': 'Unión de láminas al tallo',
        'gill-spacing': 'Separación entre láminas',
        'gill-size': 'Tamaño de las láminas',
        'gill-color': 'Color de las láminas',
        'stalk-shape': 'Forma del tallo',
        'stalk-root': 'Raíz del tallo',
        'stalk-surface-above-ring': 'Superficie tallo (arriba anillo)',
        'stalk-surface-below-ring': 'Superficie tallo (abajo anillo)',
        'stalk-color-above-ring': 'Color tallo (arriba anillo)',
        'stalk-color-below-ring': 'Color tallo (abajo anillo)',
        'veil-type': 'Tipo de velo',
        'veil-color': 'Color del velo',
        'ring-number': 'Número de anillos',
        'ring-type': 'Tipo de anillo',
        'spore-print-color': 'Color de esporas',
        'population': 'Población',
        'habitat': 'Hábitat'
    }

    value_mappings = {
        'odor': {
            'a': 'almendra', 'l': 'anís', 'c': 'creosota', 'y': 'a pescado',
            'f': 'desagradable', 'm': 'mohoso', 'n': 'sin olor', 'p': 'picante/punzante', 's': 'especiado'
        },
        'gill-size': {'b': 'anchas', 'n': 'estrechas'},
        'population': {
            'a': 'abundante', 'c': 'agrupada', 'n': 'numerosa', 's': 'dispersa',
            'v': 'varias', 'y': 'solitaria'
        },
        'ring-type': {
            'c': 'tipo telaraña', 'e': 'evanescente', 'f': 'flareado (abierto)',
            'l': 'grande', 'n': 'sin anillo', 'p': 'colgante', 's': 'envainado', 'z': 'zona'
        },
        'stalk-root': {
            'b': 'bulbosa', 'c': 'tipo garrote', 'e': 'igual (regular)', 'r': 'con raíces', '?': 'sin datos'
        },
        'spore-print-color': {
            'k': 'negro', 'n': 'marrón', 'b': 'crema', 'h': 'chocolate', 'r': 'verde',
            'o': 'naranja', 'u': 'púrpura', 'w': 'blanco', 'y': 'amarillo'
        },
        'cap-surface': {'f': 'Fibroso', 'g': 'Surcado', 'y': 'Escamoso', 's': 'Sedoso'},
        'stalk-surface-below-ring': {'f': 'Fibroso', 'y': 'Escamoso', 'k': 'Sedoso', 's': 'Liso'},
        'stalk-color-above-ring': {
            'n': 'marrón', 'b': 'crema', 'c': 'canela', 'g': 'gris', 'o': 'naranja',
            'p': 'rosa', 'e': 'rojo', 'w': 'blanco', 'y': 'amarillo'
        },
        'bruises': {'t': 'Sí', 'f': 'No'},
        'gill-attachment': {'a': 'adherida', 'd': 'descendente', 'f': 'libre', 'n': 'muesca'},
        'gill-spacing': {'c': 'cerrada', 'w': 'apretada', 'd': 'distante'},
        'stalk-shape': {'e': 'agrandándose', 't': 'estrechándose'},
        'ring-number': {'n': 'ninguno', 'o': 'uno', 't': 'dos'},
        'habitat': {
            'g': 'pastos', 'l': 'hojas', 'm': 'prados', 'p': 'senderos',
            'u': 'urbano', 'w': 'residuos', 'd': 'bosques'
        },
        'cap-shape': {'b': 'campana', 'c': 'cónica', 'x': 'convexa', 'f': 'plana', 'k': 'nudosa', 's': 'hundida'},
        'cap-color': {
            'n': 'marrón', 'b': 'crema', 'c': 'canela', 'g': 'gris', 'r': 'verde',
            'p': 'rosa', 'u': 'púrpura', 'e': 'rojo', 'w': 'blanco', 'y': 'amarillo'
        },
        'gill-color': {
            'k': 'negro', 'n': 'marrón', 'b': 'crema', 'h': 'chocolate', 'g': 'gris',
            'r': 'verde', 'o': 'naranja', 'p': 'rosa', 'u': 'púrpura', 'e': 'rojo',
            'w': 'blanco', 'y': 'amarillo'
        },
        'stalk-surface-above-ring': {'f': 'Fibroso', 'y': 'Escamoso', 'k': 'Sedoso', 's': 'Liso'},
        'stalk-color-below-ring': {
            'n': 'marrón', 'b': 'crema', 'c': 'canela', 'g': 'gris', 'o': 'naranja',
            'p': 'rosa', 'e': 'rojo', 'w': 'blanco', 'y': 'amarillo'
        },
        'veil-color': {'n': 'marrón', 'o': 'naranja', 'w': 'blanco', 'y': 'amarillo'}
    }

    
    
    
    
    

    # Feature importance
    importances = best_model.feature_importances_
    # Sort importances
    indices = np.argsort(importances)[::-1]
    top_indices = indices[:10] # Top 10 features

    top_features = [FEATURE_NAMES[i] for i in top_indices]
    # Map encoded feature names (e.g., 'odor_p' or 'cap-shape_x') to human readable labels
    def friendly_feature_label(encoded_feature):
        # encoded_feature e.g. 'odor_p' or 'cap-shape_x'
        parts = encoded_feature.rsplit('_', 1)
        if len(parts) == 2:
            col, code = parts[0], parts[1]
        else:
            col, code = encoded_feature, None

        # Column readable name
        col_name = column_mappings.get(col, col)
        # Value readable name
        value_map = value_mappings.get(col, {})
        if code is not None and code in value_map:
            value_label = value_map[code]
            # Capitalize label
            return f"{col_name}: {str(value_label).capitalize()} ({code})"
        elif code is not None:
            return f"{col_name}: {code}"
        else:
            return f"{col_name}"
    top_importances = [importances[i] for i in top_indices]
    # Build readable labels for top features
    top_friendly_labels = [friendly_feature_label(f) for f in top_features]

    # Replace encoded feature names inside the rules text with the friendly labels
    for f in FEATURE_NAMES:
        try:
            friendly = friendly_feature_label(f)
            # replace exact occurrences
            rules = rules.replace(f, friendly)
        except Exception:
            # In case of any unexpected format, skip
            pass

    

    # Generate formatted unique values with labels
    formatted_unique_values = {}
    for col, values in UNIQUE_VALUES.items():
        col_options = []
        # Sort values for better UX, if possible
        try:
            sorted_values = sorted(values)
        except:
            sorted_values = values
            
        for val in sorted_values:
            label = val
            if col in value_mappings and val in value_mappings[col]:
                label = value_mappings[col][val]
            elif col in value_mappings: 
                 # If column is mapped but value is not (shouldn't happen if complete), keep code
                 pass
            
            # Capitalize label
            label = str(label).capitalize()
            col_options.append({'code': val, 'label': label})
            
        # Use translated column name if available
        col_name = column_mappings.get(col, col)
        formatted_unique_values[col] = {
            'name': col_name,
            'options': col_options
        }

    return {
        'accuracy': best_acc,
        'best_params': best_params,
        'rules': rules,
        'confusion_matrix': cm.tolist(),
        'feature_importance': {
                'labels': top_friendly_labels,
                'values': top_importances
            },
        'unique_values': formatted_unique_values
    }

def predict_mushroom(data_dict):
    global CURRENT_MODEL, CURRENT_ENCODER, X_COLUMNS, UNIQUE_VALUES
    
    if CURRENT_MODEL is None:
        train_and_get_rules()
        
    # Create DataFrame from input dict
    input_df = pd.DataFrame([data_dict])
    
    # Ensure all columns are present
    for col in X_COLUMNS:
        if col not in input_df.columns:
            # Fill with the first unique value (mode-like) or a safe default
            input_df[col] = UNIQUE_VALUES[col][0]
            
    # Reorder columns to match training
    input_df = input_df[X_COLUMNS]
    
    # Transform using the fitted encoder
    input_encoded_array = CURRENT_ENCODER.transform(input_df)
    input_encoded = pd.DataFrame(input_encoded_array, columns=FEATURE_NAMES)
    
    prediction = CURRENT_MODEL.predict(input_encoded)[0]
    return prediction

if __name__ == "__main__":
    results = train_and_get_rules()
    print('\nMejor modelo:')
    print(results['best_params'])
    print(f"Accuracy en test: {results['accuracy']:.4f}")
    print('\nReglas del árbol de decisión:\n')
    print(results['rules'])
