import { calculatorAgent } from "../src/agents/calculatorAgent";

describe("MathAgent", () => {
    it("should calculate simple addition", async () => {
        const result = await calculatorAgent("70 + 12");
        expect(result).toBe("The result is 82");
    });

    it("should calculate multiplication and division", async () => {
        const result = await calculatorAgent("(42 * 2) / 6");
        expect(result).toBe("The result is 14");
    });

    it("should handle invalid expression", async () => {
        const result = await calculatorAgent("invalid123");
        expect(result).toBe("Sorry, I couldn't calculate that.");
    });
});
