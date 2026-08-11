export class MiniTelemetrySDK {
  public startSpan(spanName: string): string {
    return `span_${spanName}_${Date.now()}`;
  }
}
