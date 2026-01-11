import numpy as np
from flask import jsonify, request

from utils.sum_intensity import sum_intensity
from variables.parser import parser


def register_mz_endpoints(app):
    coords = np.array(parser.coordinates)
    @app.route("/api/heatmap", methods=["GET"])
    def heatmap():
        target_mz = float(request.args.get("mz"))
        mz_range = float(request.args.get("range", 0.3))

        values = []
        out = []

        for i, (x, y, _) in enumerate(coords):
            mz, intensity = parser.getspectrum(i)
            val = sum_intensity(mz, intensity, target_mz, mz_range)
            values.append(val)
            out.append({
                "x": int(x),
                "y": int(y),
                "intensity": val
            })

        return jsonify({
            "min": float(np.min(values)),
            "max": float(np.max(values)),
            "pixels": out
        })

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