from variables.parser import parser
from variables.Pixel import Pixel


def split_tissue():
    tissues = {0: [], 1: [], 2: [], 3: []}

    for i, (x, y, _) in enumerate(parser.coordinates):
        _, spectrum = parser.getspectrum(i)

        pixel = Pixel(i, x, y, spectrum)

        if x <= 150:
            tissues[0].append(pixel)
        elif x <= 250:
            tissues[1].append(pixel)
        elif x <= 370:
            tissues[2].append(pixel)
        else:
            tissues[3].append(pixel)

    return tissues
