import { BrandMark } from "./BrandMark.jsx";

export function Splash(props: { readonly isBooting?: boolean }) {
  return (
    <div
      class={props.isBooting ? "splash splash-booting" : "splash"}
      role="status"
      aria-label="Loading"
    >
      <BrandMark class="splash-mark" />
    </div>
  );
}
