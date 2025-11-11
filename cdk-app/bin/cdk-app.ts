#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack131428 } from '../lib/cdk-app-stack';

const app = new cdk.App();
new ProductApiStack131428(app, 'ProductApiStack131428', {});
