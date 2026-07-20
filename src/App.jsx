import {
  LineChart,
  Line,
} from "recharts";
import { salesData } from "./data/salesData";

const data = salesData;

function App() {
  return (
    <div>
      <h1>My First Recharts</h1>

      <LineChart
        width={500}
        height={300}
        data={data}
      >
        <Line
          dataKey="sales"
        />
      </LineChart>
    </div>
  );
}

export default App;