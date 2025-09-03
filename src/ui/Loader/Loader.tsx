import type { FC, CSSProperties } from "react";
import { BeatLoader } from "react-spinners";

import "./Loader.css";

type LoaderProps = {
  size?: number;
  color?: string;
  loading?: boolean;
  cssOverride?: CSSProperties;
};

export const Loader: FC<LoaderProps> = ({
  size = 50,
  color = "#fff",
  loading = true,
  cssOverride = {
    display: "block",
    margin: "0 auto",
    borderColor: "red",
  },
}) => {
  return (
    <BeatLoader
      color={color}
      loading={loading}
      cssOverride={cssOverride}
      size={size}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  );
};
