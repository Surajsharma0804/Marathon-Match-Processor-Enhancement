import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as sns from 'aws-cdk-lib/aws-sns';
export declare class CoreStack extends cdk.Stack {
    readonly submissionTopic: sns.Topic;
    constructor(scope: Construct, id: string, props?: cdk.StackProps);
}
