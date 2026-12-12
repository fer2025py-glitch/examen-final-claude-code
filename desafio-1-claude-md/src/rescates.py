def clasificar_urgencia(ubicacion: str, cantidad_estimada: int, cerca_escuela: bool) -> str:
    if cerca_escuela or cantidad_estimada > 5000:
        return "ALTA"
    if cantidad_estimada >= 1000:
        return "MEDIA"
    return "BAJA"
