function GetTransform(positionX, positionY, rotation, scale) {
    const rad = rotation * Math.PI / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    // 3x3 TRS matrix in column-major order:
    // Col 0: [s*cos, s*sin, 0]
    // Col 1: [-s*sin, s*cos, 0]
    // Col 2: [tx, ty, 1]
    return [
        scale * cos,   scale * sin,  0,   // column 0
       -scale * sin,   scale * cos,  0,   // column 1
        positionX,     positionY,    1    // column 2
    ];
}

function ApplyTransform(trans1, trans2) {
    // Result = trans2 * trans1  (apply trans1 first, then trans2)
    // Column-major indexing: M[col*3 + row]
    const result = new Array(9);

    for (let col = 0; col < 3; col++) {
        for (let row = 0; row < 3; row++) {
            let sum = 0;
            for (let k = 0; k < 3; k++) {
                // trans2[k*3 + row] * trans1[col*3 + k]
                sum += trans2[k * 3 + row] * trans1[col * 3 + k];
            }
            result[col * 3 + row] = sum;
        }
    }

    return result;
}