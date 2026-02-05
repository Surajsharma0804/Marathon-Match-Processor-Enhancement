#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { CoreStack } from '../lib/core-stack';

import { RoutingStack } from '../lib/routing-stack';

const app = new cdk.App();

// Phase 1: Core Stack
const core = new CoreStack(app, 'CoreStack', {
    env: {
        account: process.env.CDK_DEFAULT_ACCOUNT!,
        region: process.env.CDK_DEFAULT_REGION!
    },
});

// Phase 2: Routing Stack
const routing = new RoutingStack(app, 'RoutingStack', {
    topic: core.submissionTopic,
    env: {
        account: process.env.CDK_DEFAULT_ACCOUNT!,
        region: process.env.CDK_DEFAULT_REGION!
    },
});
