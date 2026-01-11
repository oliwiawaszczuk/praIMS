import numpy as np


def sum_intensity(mz, intensity, target_mz, mz_range):
    mask = (mz >= target_mz - mz_range) & (mz <= target_mz + mz_range)
    return float(np.sum(intensity[mask]))
