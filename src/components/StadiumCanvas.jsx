import { useState } from "react";
import {
  Stage,
  Layer,
  Line,
  Image,
  Rect,
  Text,
  Group,
} from "react-konva";
import useImage from "use-image";

import zones from "../server/data/zones.json";

export default function StadiumCanvas({
  selectedZone,
  setSelectedZone,
}) {
  const [hovered, setHovered] =
    useState(null);

  const [hoveredZone, setHoveredZone] =
    useState(null);

  const [mousePos, setMousePos] =
    useState({
      x: 0,
      y: 0,
    });

  const [image] =
    useImage("/stadium.png");

  return (
    <div className="w-full overflow-hidden bg-white rounded-xl">
      <Stage
        width={1000}
        height={750}
        draggable
      >
        <Layer>
          {/* Stadium Background */}

          <Image
            image={image}
            width={1000}
            height={750}
          />

          {/* Zones */}

          {zones.map((zone) => (
            <Line
              key={zone.id}
              points={zone.points}
              closed
 fill={
  zone.status === "sold_out"
    ? hovered === zone.id
      ? "rgba(239,68,68,0.9)"
      : "rgba(239,68,68,0.55)"
    : zone.status ===
      "almost_sold_out"
    ? hovered === zone.id
      ? "rgba(220,38,38,0.9)"
      : "rgba(220,38,38,0.55)"
    : zone.status === "limited"
    ? hovered === zone.id
      ? "rgba(245,158,11,0.9)"
      : "rgba(245,158,11,0.55)"
    : zone.status ===
      "coming_soon"
    ? hovered === zone.id
      ? "rgba(107,114,128,0.9)"
      : "rgba(107,114,128,0.55)"
    : hovered === zone.id
    ? "rgba(34,197,94,0.9)"
    : "rgba(34,197,94,0.45)"
}
              stroke={
                hovered === zone.id
                  ? "#22c55e"
                  : "#ffffff"
              }
              strokeWidth={
                hovered === zone.id
                  ? 3
                  : 2
              }
              perfectDrawEnabled
              shadowBlur={
                hovered === zone.id
                  ? 10
                  : 0
              }
              shadowOpacity={0.3}
              onClick={() =>
                setSelectedZone(zone)
              }
              onTap={() =>
                setSelectedZone(zone)
              }
              onMouseEnter={(e) => {
                const stage =
                  e.target.getStage();

                const pointer =
                  stage.getPointerPosition();

                setHovered(zone.id);
                setHoveredZone(zone);

                setMousePos(pointer);

                document.body.style.cursor =
                  "pointer";
              }}
              onMouseMove={(e) => {
                const stage =
                  e.target.getStage();

                const pointer =
                  stage.getPointerPosition();

                setMousePos(pointer);
              }}
              onMouseLeave={() => {
                setHovered(null);
                setHoveredZone(null);

                document.body.style.cursor =
                  "default";
              }}
            />
          ))}

          {/* Tooltip */}

{hoveredZone && (
  <Group
    x={
      mousePos.x > 700
        ? mousePos.x - 270
        : mousePos.x + 15
    }
    y={
      mousePos.y > 600
        ? mousePos.y - 180
        : mousePos.y - 10
    }
  >
    {/* Card */}

    <Rect
      width={250}
      height={150}
      fill="white"
      cornerRadius={16}
      shadowColor="black"
      shadowBlur={20}
      shadowOpacity={0.15}
      shadowOffset={{
        x: 0,
        y: 6,
      }}
    />

    {/* Zone Name */}

    <Text
      x={15}
      y={12}
      text={hoveredZone.name}
      fontSize={18}
      fontStyle="bold"
      fill="#111827"
    />

    {/* Category Badge */}

    <Rect
      x={15}
      y={40}
      width={80}
      height={24}
      cornerRadius={12}
      fill={
        hoveredZone.category === "VIP"
          ? "#FEF3C7"
          : hoveredZone.category ===
            "Family"
          ? "#DBEAFE"
          : hoveredZone.category ===
            "Student"
          ? "#EDE9FE"
          : "#F3F4F6"
      }
    />

    <Text
      x={25}
      y={46}
      text={hoveredZone.category}
      fontSize={12}
      fontStyle="bold"
      fill="#374151"
    />

    {/* Price */}

    <Text
      x={15}
      y={80}
      text={`₹${hoveredZone.price.toLocaleString()}`}
      fontSize={24}
      fontStyle="bold"
      fill="#16A34A"
    />

    {/* Availability */}

    <Text
      x={15}
      y={112}
      text={`${hoveredZone.availableSeats} seats available`}
      fontSize={13}
      fill="#4B5563"
    />

    {/* Rating */}

    <Text
      x={15}
      y={130}
      text={
        "★".repeat(
          hoveredZone.viewRating
        )
      }
      fontSize={13}
      fill="#F59E0B"
    />

    {/* Status Badge */}

    <Rect
      x={160}
      y={15}
      width={75}
      height={24}
      cornerRadius={12}
      fill={
        hoveredZone.status ===
        "sold_out"
          ? "#FEE2E2"
          : hoveredZone.status ===
            "limited"
          ? "#FEF3C7"
          : hoveredZone.status ===
            "almost_sold_out"
          ? "#FECACA"
          : hoveredZone.status ===
            "coming_soon"
          ? "#E5E7EB"
          : "#DCFCE7"
      }
    />

    <Text
      x={172}
      y={21}
      text={
        hoveredZone.status ===
        "available"
          ? "Available"
          : hoveredZone.status ===
            "limited"
          ? "Limited"
          : hoveredZone.status ===
            "almost_sold_out"
          ? "Few Left"
          : hoveredZone.status ===
            "sold_out"
          ? "Sold Out"
          : "Soon"
      }
      fontSize={11}
      fontStyle="bold"
      fill="#374151"
    />
  </Group>
)}
        </Layer>
      </Stage>
    </div>
  );
}