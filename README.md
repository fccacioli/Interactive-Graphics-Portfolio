# 2D UAV Simulation & Transformations

Implementation of a 2D UAV simulation focusing on coordinate system transformations and matrix arithmetic.

## Overview
This project involves implementing fundamental 2D linear algebra transformations from scratch to control a UAV (Unmanned Aerial Vehicle) and its propellers.

## Implementation Details
- **GetTransform:** Implements a 3x3 transformation matrix (column-major order) applying scale, rotation, and translation in the correct concatenation order.
- **ApplyTransform:** Implements matrix multiplication to combine two 3x3 matrices, enabling hierarchical transformations (local propeller movement combined with global body movement).

## Technical Notes
- The core logic was implemented in JavaScript to handle the coordinate systems of the UAV body and its shadow.
- The project demonstrates foundational knowledge of affine transformations and matrix stack manipulation required for computer graphics.
