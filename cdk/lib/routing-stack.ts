import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as path from 'path';

interface RoutingStackProps extends cdk.StackProps {
    topic: sns.Topic;
}

export class RoutingStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props: RoutingStackProps) {
        super(scope, id, props);

        const router = new lambda.Function(this, 'SubmissionRouter', {
            runtime: lambda.Runtime.NODEJS_20_X,
            handler: 'router.handler',
            code: lambda.Code.fromAsset(path.join(__dirname, '../../lambdas/submission-router/dist')),
            // Pointing to dist because we will transpile it. 
            // Alternatively, we could use NodejsFunction from aws-lambda-nodejs to auto-build.
            // Given requirements for "production-grade" and "CDK deployment", NodejsFunction is cleaner 
            // but standard lambda with explicit build step gives more control.
            // Let's stick to NodejsFunction for best practice "CDK" way if we had esbuild, 
            // but we set up a manual tsconfig/build in the lambda folder.
            // So we will assume `npm run build` is run before `cdk deploy`.
            environment: {
                TOPIC_ARN: props.topic.topicArn
            },
            timeout: cdk.Duration.seconds(30),
            memorySize: 256
        });

        props.topic.grantPublish(router);

        // Placeholder for MSK event source mapping
        // const mskEventSource = new sources.ManagedKafkaEventSource({
        //   clusterArn: '...',
        //   topic: 'submissions',
        //   startingPosition: lambda.StartingPosition.TRIM_HORIZON
        // });
        // router.addEventSource(mskEventSource);
    }
}
