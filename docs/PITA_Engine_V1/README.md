# PITA Engine V1.0
Prototipo vectorial dibujado a partir de Cartoon Toon 10. No es un calco exacto.
Abre demo.html en Chrome o Safari. No requiere servidor ni dependencias.
React: copia PitaCharacter.tsx y pita.css al mismo directorio e importa el componente. Controla state con idle, wave, walk o celebrate. El estado walk es un balanceo de piernas, no un ciclo de marcha completo. Usa una instancia por página para evitar IDs SVG duplicados.
El SVG contiene grupos editables para extremidades, relleno, rostro, cinta y delantal. No hay rig Rive ni GLB. El seguimiento del cursor y expresiones adicionales quedan pendientes.
