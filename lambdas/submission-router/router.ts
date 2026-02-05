import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const sns = new SNSClient({});
const topicArn = process.env.TOPIC_ARN!;

export const handler = async (event: any) => {
    // Basic structured logging
    console.log(JSON.stringify({
        level: 'INFO',
        message: 'Processing MSK event batch',
        recordCount: event.records ? Object.keys(event.records).length : 0
    }));

    if (!event.records) {
        console.warn(JSON.stringify({ level: 'WARN', message: 'No records found in event' }));
        return;
    }

    const records = [];
    // MSK event records are grouped by topic-partition keys
    for (const key in event.records) {
        records.push(...event.records[key]);
    }

    for (const record of records) {
        try {
            // value is base64 encoded in MSK events
            const payload = Buffer.from(record.value, 'base64').toString('utf-8');
            const message = JSON.parse(payload);

            console.log(JSON.stringify({
                level: 'INFO',
                message: 'Routing submission',
                submissionId: message.submissionId
            }));

            await sns.send(new PublishCommand({
                TopicArn: topicArn,
                Message: JSON.stringify(message),
                MessageAttributes: {
                    challengeId: {
                        DataType: 'String',
                        StringValue: message.challengeId || 'default'
                    },
                    techStack: {
                        DataType: 'String',
                        StringValue: message.techStack || 'cpp' // Example routing attribute
                    }
                }
            }));
        } catch (error: any) {
            console.error(JSON.stringify({
                level: 'ERROR',
                message: 'Failed to process record',
                error: error.message,
                record: record
            }));
            // In a real production system, you might send this to a DLQ explicitly 
            // if you don't want the entire batch to fail.
            // For now, we allow the failure to propagate if strict ordering is key, 
            // OR we swallow it to keep the batch moving (depending on reqs).
            // Let's throw to trigger Lambda retry/DLQ for the whole batch for safety.
            throw error;
        }
    }
};
