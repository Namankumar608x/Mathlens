import { Box, Compass } from 'lucide-react';

export const GAMES_REGISTRY = [
  {
    id: 'rubrics',
    path: '/games/rubrics',
    title: 'RubikLens',
    subtitle: '3×3 Cube Transformations & Rotation Matrices',
    category: 'Linear Algebra & Symmetry',
    icon: Box,
    formula: "C' = R(−90°)C,  R⁴ = I",
    description:
      'Explore six coupled 3×3 numerical cube matrices, 2×2 coordinate rotation, disjoint sticker cycles, and order-4 periodicity.'
  },
  {
    id: 'carrom',
    path: '/games/carrom',
    title: 'CarromLens',
    subtitle: 'Coordinate Vectors, Direction & Rotation Matrices',
    category: 'Vector Geometry & Motion',
    icon: Compass,
    formula: 'd = C − S,  Cₙ = C₀ + n R(θ)d₀',
    description:
      'Explore a 10×10 Cartesian carrom board, striker-to-coin direction vectors, vector addition trajectories, and 2×2 rotation matrices.'
  }
];
