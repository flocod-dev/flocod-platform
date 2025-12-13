export type FlowStep = {
  id: string;
  type: string;
  input?: unknown;
};

export type FlowDefinition = {
  id: string;
  steps: FlowStep[];
};

export function defineFlow(flow: FlowDefinition): FlowDefinition {
  return flow;
}
