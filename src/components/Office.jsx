import { Backdrop } from "./basics";

// The room behind the patients. The chair in the picture stays behind them.
function Office({ top = 0 }) {
  return <Backdrop name="office" top={top} height={607} focus="50% 62%" />;
}

export default Office;
