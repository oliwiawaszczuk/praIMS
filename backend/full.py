

# =========================
# KONFIGURACJA
# =========================

MZ_RANGE_DEFAULT = 0.3

coords = np.array(parser.coordinates)  # (x, y, z)

# =========================
# POMOCNICZE
# =========================

def sum_intensity(mz, intensity, target_mz, mz_range):
    mask = (mz >= target_mz - mz_range) & (mz <= target_mz + mz_range)
    return float(np.sum(intensity[mask]))


# =========================
# ENDPOINTY
# =========================

@app.route("/api/info", methods=["GET"])
def info():
    return jsonify({
        "num_pixels": len(coords),
        "mz_min": float(parser.getspectrum(0)[0][0]),
        "mz_max": float(parser.getspectrum(0)[0][-1]),
    })


@app.route("/api/pixels", methods=["GET"])
def pixels():
    """
    Zwraca wszystkie współrzędne (tkanka)
    """
    return jsonify([
        {"x": int(x), "y": int(y)}
        for x, y, _ in coords
    ])


@app.route("/api/heatmap", methods=["GET"])
def heatmap():
    """
    Heatmapa dla m/z ± range
    """
    target_mz = float(request.args.get("mz"))
    mz_range = float(request.args.get("range", MZ_RANGE_DEFAULT))

    values = []
    out = []

    for i, (x, y, _) in enumerate(coords):
        mz, intensity = parser.getspectrum(i)
        val = sum_intensity(mz, intensity, target_mz, mz_range)
        values.append(val)
        out.append({
            "x": int(x),
            "y": int(y),
            "value": val
        })

    return jsonify({
        "min": float(np.min(values)),
        "max": float(np.max(values)),
        "pixels": out
    })


@app.route("/api/spectrum", methods=["GET"])
def spectrum():
    """
    Widmo pojedynczego piksela
    """
    x = int(request.args.get("x"))
    y = int(request.args.get("y"))

    for i, (px, py, _) in enumerate(coords):
        if int(px) == x and int(py) == y:
            mz, intensity = parser.getspectrum(i)
            return jsonify({
                "mz": mz.tolist(),
                "intensity": intensity.tolist()
            })

    return jsonify({"error": "pixel not found"}), 404


# =========================
# MAIN
# =========================


