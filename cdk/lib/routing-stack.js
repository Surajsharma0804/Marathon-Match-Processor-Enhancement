"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutingStack = void 0;
const cdk = require("aws-cdk-lib");
const lambda = require("aws-cdk-lib/aws-lambda");
const path = require("path");
class RoutingStack extends cdk.Stack {
    constructor(scope, id, props) {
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
exports.RoutingStack = RoutingStack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGluZy1zdGFjay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbInJvdXRpbmctc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsbUNBQW1DO0FBRW5DLGlEQUFpRDtBQUVqRCw2QkFBNkI7QUFNN0IsTUFBYSxZQUFhLFNBQVEsR0FBRyxDQUFDLEtBQUs7SUFDdkMsWUFBWSxLQUFnQixFQUFFLEVBQVUsRUFBRSxLQUF3QjtRQUM5RCxLQUFLLENBQUMsS0FBSyxFQUFFLEVBQUUsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUV4QixNQUFNLE1BQU0sR0FBRyxJQUFJLE1BQU0sQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFFLGtCQUFrQixFQUFFO1lBQ3pELE9BQU8sRUFBRSxNQUFNLENBQUMsT0FBTyxDQUFDLFdBQVc7WUFDbkMsT0FBTyxFQUFFLGdCQUFnQjtZQUN6QixJQUFJLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsc0NBQXNDLENBQUMsQ0FBQztZQUN6RixrREFBa0Q7WUFDbEQsbUZBQW1GO1lBQ25GLDZGQUE2RjtZQUM3RixtRUFBbUU7WUFDbkUsZ0ZBQWdGO1lBQ2hGLDhEQUE4RDtZQUM5RCxnRUFBZ0U7WUFDaEUsV0FBVyxFQUFFO2dCQUNULFNBQVMsRUFBRSxLQUFLLENBQUMsS0FBSyxDQUFDLFFBQVE7YUFDbEM7WUFDRCxPQUFPLEVBQUUsR0FBRyxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1lBQ2pDLFVBQVUsRUFBRSxHQUFHO1NBQ2xCLENBQUMsQ0FBQztRQUVILEtBQUssQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBRWpDLDJDQUEyQztRQUMzQywrREFBK0Q7UUFDL0QsdUJBQXVCO1FBQ3ZCLDBCQUEwQjtRQUMxQiwyREFBMkQ7UUFDM0QsTUFBTTtRQUNOLHlDQUF5QztJQUM3QyxDQUFDO0NBQ0o7QUFoQ0Qsb0NBZ0NDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0ICogYXMgY2RrIGZyb20gJ2F3cy1jZGstbGliJztcclxuaW1wb3J0IHsgQ29uc3RydWN0IH0gZnJvbSAnY29uc3RydWN0cyc7XHJcbmltcG9ydCAqIGFzIGxhbWJkYSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtbGFtYmRhJztcclxuaW1wb3J0ICogYXMgc25zIGZyb20gJ2F3cy1jZGstbGliL2F3cy1zbnMnO1xyXG5pbXBvcnQgKiBhcyBwYXRoIGZyb20gJ3BhdGgnO1xyXG5cclxuaW50ZXJmYWNlIFJvdXRpbmdTdGFja1Byb3BzIGV4dGVuZHMgY2RrLlN0YWNrUHJvcHMge1xyXG4gICAgdG9waWM6IHNucy5Ub3BpYztcclxufVxyXG5cclxuZXhwb3J0IGNsYXNzIFJvdXRpbmdTdGFjayBleHRlbmRzIGNkay5TdGFjayB7XHJcbiAgICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wczogUm91dGluZ1N0YWNrUHJvcHMpIHtcclxuICAgICAgICBzdXBlcihzY29wZSwgaWQsIHByb3BzKTtcclxuXHJcbiAgICAgICAgY29uc3Qgcm91dGVyID0gbmV3IGxhbWJkYS5GdW5jdGlvbih0aGlzLCAnU3VibWlzc2lvblJvdXRlcicsIHtcclxuICAgICAgICAgICAgcnVudGltZTogbGFtYmRhLlJ1bnRpbWUuTk9ERUpTXzIwX1gsXHJcbiAgICAgICAgICAgIGhhbmRsZXI6ICdyb3V0ZXIuaGFuZGxlcicsXHJcbiAgICAgICAgICAgIGNvZGU6IGxhbWJkYS5Db2RlLmZyb21Bc3NldChwYXRoLmpvaW4oX19kaXJuYW1lLCAnLi4vLi4vbGFtYmRhcy9zdWJtaXNzaW9uLXJvdXRlci9kaXN0JykpLFxyXG4gICAgICAgICAgICAvLyBQb2ludGluZyB0byBkaXN0IGJlY2F1c2Ugd2Ugd2lsbCB0cmFuc3BpbGUgaXQuIFxyXG4gICAgICAgICAgICAvLyBBbHRlcm5hdGl2ZWx5LCB3ZSBjb3VsZCB1c2UgTm9kZWpzRnVuY3Rpb24gZnJvbSBhd3MtbGFtYmRhLW5vZGVqcyB0byBhdXRvLWJ1aWxkLlxyXG4gICAgICAgICAgICAvLyBHaXZlbiByZXF1aXJlbWVudHMgZm9yIFwicHJvZHVjdGlvbi1ncmFkZVwiIGFuZCBcIkNESyBkZXBsb3ltZW50XCIsIE5vZGVqc0Z1bmN0aW9uIGlzIGNsZWFuZXIgXHJcbiAgICAgICAgICAgIC8vIGJ1dCBzdGFuZGFyZCBsYW1iZGEgd2l0aCBleHBsaWNpdCBidWlsZCBzdGVwIGdpdmVzIG1vcmUgY29udHJvbC5cclxuICAgICAgICAgICAgLy8gTGV0J3Mgc3RpY2sgdG8gTm9kZWpzRnVuY3Rpb24gZm9yIGJlc3QgcHJhY3RpY2UgXCJDREtcIiB3YXkgaWYgd2UgaGFkIGVzYnVpbGQsIFxyXG4gICAgICAgICAgICAvLyBidXQgd2Ugc2V0IHVwIGEgbWFudWFsIHRzY29uZmlnL2J1aWxkIGluIHRoZSBsYW1iZGEgZm9sZGVyLlxyXG4gICAgICAgICAgICAvLyBTbyB3ZSB3aWxsIGFzc3VtZSBgbnBtIHJ1biBidWlsZGAgaXMgcnVuIGJlZm9yZSBgY2RrIGRlcGxveWAuXHJcbiAgICAgICAgICAgIGVudmlyb25tZW50OiB7XHJcbiAgICAgICAgICAgICAgICBUT1BJQ19BUk46IHByb3BzLnRvcGljLnRvcGljQXJuXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHRpbWVvdXQ6IGNkay5EdXJhdGlvbi5zZWNvbmRzKDMwKSxcclxuICAgICAgICAgICAgbWVtb3J5U2l6ZTogMjU2XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHByb3BzLnRvcGljLmdyYW50UHVibGlzaChyb3V0ZXIpO1xyXG5cclxuICAgICAgICAvLyBQbGFjZWhvbGRlciBmb3IgTVNLIGV2ZW50IHNvdXJjZSBtYXBwaW5nXHJcbiAgICAgICAgLy8gY29uc3QgbXNrRXZlbnRTb3VyY2UgPSBuZXcgc291cmNlcy5NYW5hZ2VkS2Fma2FFdmVudFNvdXJjZSh7XHJcbiAgICAgICAgLy8gICBjbHVzdGVyQXJuOiAnLi4uJyxcclxuICAgICAgICAvLyAgIHRvcGljOiAnc3VibWlzc2lvbnMnLFxyXG4gICAgICAgIC8vICAgc3RhcnRpbmdQb3NpdGlvbjogbGFtYmRhLlN0YXJ0aW5nUG9zaXRpb24uVFJJTV9IT1JJWk9OXHJcbiAgICAgICAgLy8gfSk7XHJcbiAgICAgICAgLy8gcm91dGVyLmFkZEV2ZW50U291cmNlKG1za0V2ZW50U291cmNlKTtcclxuICAgIH1cclxufVxyXG4iXX0=