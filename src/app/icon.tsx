import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A192F",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            width: "18px",
            height: "18px",
            border: "3px solid #C58B38",
            borderRightColor: "#0C5A3E",
            borderBottomColor: "#0C5A3E",
            transform: "rotate(45deg)",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
