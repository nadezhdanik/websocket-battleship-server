import { Cell } from "../models/cell.ts";
import { Ship } from "../models/ship.ts";

export const getShipCells = (ship: Ship): Cell[] => {
  const cells = [];
  const { x, y } = ship.position;
  const horizontal = ship.direction;

  for (let i = 0; i < ship.length; i++) {
    cells.push({
      x: horizontal ? x + i : x,
      y: horizontal ? y : y + i,
    });
  }

  return cells;
};
