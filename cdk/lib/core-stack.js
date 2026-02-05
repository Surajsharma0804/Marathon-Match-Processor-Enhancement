"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreStack = void 0;
const cdk = require("aws-cdk-lib");
const sns = require("aws-cdk-lib/aws-sns");
class CoreStack extends cdk.Stack {
    constructor(scope, id, props) {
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
exports.CoreStack = CoreStack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29yZS1zdGFjay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImNvcmUtc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsbUNBQW1DO0FBRW5DLDJDQUEyQztBQUUzQyxNQUFhLFNBQVUsU0FBUSxHQUFHLENBQUMsS0FBSztJQUdwQyxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQXNCO1FBQzVELEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLElBQUksQ0FBQyxlQUFlLEdBQUcsSUFBSSxHQUFHLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRSxrQkFBa0IsRUFBRTtZQUMzRCxTQUFTLEVBQUUsbUJBQW1CO1lBQzlCLFdBQVcsRUFBRSx5QkFBeUI7U0FDekMsQ0FBQyxDQUFDO1FBRUgsNkVBQTZFO1FBQzdFLElBQUksR0FBRyxDQUFDLFNBQVMsQ0FBQyxJQUFJLEVBQUUsb0JBQW9CLEVBQUU7WUFDMUMsS0FBSyxFQUFFLElBQUksQ0FBQyxlQUFlLENBQUMsUUFBUTtZQUNwQyxXQUFXLEVBQUUsd0NBQXdDO1NBQ3hELENBQUMsQ0FBQztJQUNQLENBQUM7Q0FDSjtBQWpCRCw4QkFpQkMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgKiBhcyBjZGsgZnJvbSAnYXdzLWNkay1saWInO1xyXG5pbXBvcnQgeyBDb25zdHJ1Y3QgfSBmcm9tICdjb25zdHJ1Y3RzJztcclxuaW1wb3J0ICogYXMgc25zIGZyb20gJ2F3cy1jZGstbGliL2F3cy1zbnMnO1xyXG5cclxuZXhwb3J0IGNsYXNzIENvcmVTdGFjayBleHRlbmRzIGNkay5TdGFjayB7XHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgc3VibWlzc2lvblRvcGljOiBzbnMuVG9waWM7XHJcblxyXG4gICAgY29uc3RydWN0b3Ioc2NvcGU6IENvbnN0cnVjdCwgaWQ6IHN0cmluZywgcHJvcHM/OiBjZGsuU3RhY2tQcm9wcykge1xyXG4gICAgICAgIHN1cGVyKHNjb3BlLCBpZCwgcHJvcHMpO1xyXG5cclxuICAgICAgICB0aGlzLnN1Ym1pc3Npb25Ub3BpYyA9IG5ldyBzbnMuVG9waWModGhpcywgJ1N1Ym1pc3Npb25FdmVudHMnLCB7XHJcbiAgICAgICAgICAgIHRvcGljTmFtZTogJ3N1Ym1pc3Npb24tZXZlbnRzJyxcclxuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdTdWJtaXNzaW9uIEV2ZW50cyBUb3BpYydcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgLy8gT3V0cHV0IHRoZSB0b3BpYyBBUk4gKHVzZWZ1bCBmb3IgY3Jvc3Mtc3RhY2sgcmVmZXJlbmNlcyBvciBleHRlcm5hbCB0b29scylcclxuICAgICAgICBuZXcgY2RrLkNmbk91dHB1dCh0aGlzLCAnU3VibWlzc2lvblRvcGljQXJuJywge1xyXG4gICAgICAgICAgICB2YWx1ZTogdGhpcy5zdWJtaXNzaW9uVG9waWMudG9waWNBcm4sXHJcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnQVJOIG9mIHRoZSBTdWJtaXNzaW9uIEV2ZW50cyBTTlMgVG9waWMnXHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcbn1cclxuIl19