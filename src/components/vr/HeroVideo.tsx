import { Telemetry } from "./Primitives";

export function TelemetryStrip() {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      <Telemetry label="Models in prod" unit="k req/s" min={2.1} max={9.4} />
      <Telemetry label="Fleet uptime" unit="%" min={99.1} max={99.9} />
      <Telemetry label="Edge latency" unit="ms" min={7} max={24} />
      <Telemetry label="Pipelines green" unit="%" min={94} max={100} />
    </div>
  );
}
