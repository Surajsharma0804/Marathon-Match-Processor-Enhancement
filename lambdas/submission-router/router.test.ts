import { mockClient } from "aws-sdk-client-mock";
import { SNSClient, PublishCommand, PublishCommandInput } from "@aws-sdk/client-sns";
import { handler } from "./router";

const snsMock = mockClient(SNSClient);

describe("Router Lambda", () => {
    beforeEach(() => {
        snsMock.reset();
        process.env.TOPIC_ARN = "arn:aws:sns:us-east-1:123456789012:test-topic";
    });

    it("should process valid MSK records", async () => {
        const payload = JSON.stringify({ submissionId: "123", challengeId: "c1" });
        const encoded = Buffer.from(payload).toString("base64");

        const event = {
            records: {
                "topic-0": [
                    { value: encoded }
                ]
            }
        };

        await handler(event);

        expect(snsMock.calls()).toHaveLength(1);
        const input = snsMock.call(0).args[0].input as PublishCommandInput;
        expect(JSON.parse(input.Message!)).toEqual({ submissionId: "123", challengeId: "c1" });
    });

    it("should skip if no records", async () => {
        await handler({});
        expect(snsMock.calls()).toHaveLength(0);
    });
});
