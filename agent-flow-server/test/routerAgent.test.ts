import { routeMessage } from "../src/agents/routerAgents";

jest.mock("../src/agents/calculatorAgent", () => ({
    calculatorAgent: jest.fn(async (message: string) => `The result is ${message}`)
}));

jest.mock("../src/agents/faqAgent", () => ({
    faqAgent: jest.fn(async () => "FAQ Answer")
}));

jest.mock("../src/agents/smallTaskAgent", () => ({
    smallTalkAgent: jest.fn(async () => "SmallTalk Reply")
}));

describe("RouterAgent", () => {
    it("should route math expressions to calculatorAgent", async () => {
        const { workflow, result } = await routeMessage({
            message: "65 * 3.11",
            user_id: "user1",
            conversation_id: "conv1"
        });

        expect(workflow[0].decision).toBe("calculatorAgent");
        expect(result).toContain("The result is");
    });

    it("should route FAQ-like messages to faqAgent", async () => {
        const { workflow, result } = await routeMessage({
            message: "What is your name?",
            user_id: "user1",
            conversation_id: "conv1"
        });

        expect(workflow[0].decision).toBe("faqAgent");
        expect(result).toBe("FAQ Answer");
    });

    it("should route other messages to smallTalkAgent", async () => {
        const { workflow, result } = await routeMessage({
            message: "Hello there!",
            user_id: "user1",
            conversation_id: "conv1"
        });

        expect(workflow[0].decision).toBe("smallTalkAgent");
        expect(result).toBe("SmallTalk Reply");
    });
});
