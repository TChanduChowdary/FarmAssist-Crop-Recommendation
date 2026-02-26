import os
import sys
import glob
import pandas as pd
import pickle
from sklearn.ensemble import RandomForestClassifier


def find_csv_path():
	# priority: CLI arg, common names, then any csv in cwd
	candidates = []
	if len(sys.argv) > 1:
		candidates.append(sys.argv[1])
	candidates += [
		"crop_data.csv",
		"Crop_recommendation.csv",
		"Crop_Recommendation.csv",
	]
	# add all CSVs in cwd (preserve order)
	candidates += sorted(glob.glob("*.csv"))

	for c in candidates:
		if not c:
			continue
		if os.path.exists(c):
			return c
	# nothing found
	files = sorted(glob.glob("*"))
	csvs = sorted(glob.glob("*.csv"))
	raise FileNotFoundError(
		"No CSV data file found. Tried: {}. Files in cwd: {}. CSV files found: {}.\n"
		"Place your training CSV (e.g. Crop_recommendation.csv) in this folder or pass its path as the first argument to this script."
		.format(','.join(candidates), ','.join(files[:20]), ','.join(csvs))
	)


csv_path = find_csv_path()
print(f"Using CSV data file: {csv_path}")

data = pd.read_csv(csv_path)

# basic validation
required = {"N", "P", "K","temperature","humidity","ph","rainfall", "label"}
missing = required - set(data.columns)
if missing:
	raise ValueError(f"CSV file {csv_path} is missing required columns: {missing}. Available columns: {list(data.columns)}")

X = data[['N', 'P', 'K' ,'temperature','humidity','ph','rainfall']]
y = data['label']

model = RandomForestClassifier()
model.fit(X, y)

pickle.dump(model, open("model.pkl", "wb"))

print("Model created -> model.pkl")
