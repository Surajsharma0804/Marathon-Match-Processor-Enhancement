import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as sns from 'aws-cdk-lib/aws-sns';

export class CoreStack extends cdk.Stack {
    public readonly submissionTopic: sns.Topic;

    constructor(scope: Construct, id: string, props?: cdk.StackProps) {
        super(scope, id, props);

        this.submissionTopic = new sns.Topic(this, 'SubmissionEvents', {
            topicName: 'submission-events',
            displayName: 'Submission Events Topic'
        });

        // Output the topic ARN (useful for cross-stack references or external tools)
        new cdk.CfnOutput(this, 'SubmissionTopicArn', {
            value: this.submissionTopic.topicArn,
            description: 'ARN of the Submission Events SNS Topic'
        });
    }
}
