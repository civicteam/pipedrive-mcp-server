import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const pipelineTools: Tool[] = [
  {
    name: 'get_pipelines',
    description: 'Get all pipelines',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_pipeline',
    description: 'Get a specific pipeline by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Pipeline ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_stages',
    description: 'Get pipeline stages',
    inputSchema: {
      type: 'object',
      properties: {
        pipeline_id: {
          type: 'number',
          description: 'Filter stages by pipeline ID',
        },
      },
    },
  },
  {
    name: 'get_stage',
    description: 'Get a specific stage by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Stage ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'create_pipeline',
    description: 'Create a new pipeline in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Pipeline name (required)',
        },
        deal_probability: {
          type: 'number',
          enum: [0, 1],
          description: 'Whether deal probability is enabled (0: no, 1: yes)',
        },
        order_nr: {
          type: 'number',
          description: 'Pipeline order number',
        },
        active: {
          type: 'boolean',
          description: 'Whether the pipeline is active',
        },
      },
      required: ['name'],
    },
  },
  {
    name: 'update_pipeline',
    description: 'Update an existing pipeline in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Pipeline ID to update (required)',
        },
        name: {
          type: 'string',
          description: 'Pipeline name',
        },
        deal_probability: {
          type: 'number',
          enum: [0, 1],
          description: 'Whether deal probability is enabled',
        },
        order_nr: {
          type: 'number',
          description: 'Pipeline order number',
        },
        active: {
          type: 'boolean',
          description: 'Whether the pipeline is active',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_pipeline',
    description: 'Delete a pipeline from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Pipeline ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'create_stage',
    description: 'Create a new stage in a pipeline',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Stage name (required)',
        },
        pipeline_id: {
          type: 'number',
          description: 'Pipeline ID (required)',
        },
        deal_probability: {
          type: 'number',
          description: 'Deal success probability (0-100)',
        },
        rotten_days: {
          type: 'number',
          description: 'Number of days until deals in this stage are considered rotten',
        },
        rotten_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Whether rotten flag is enabled (0: no, 1: yes)',
        },
        order_nr: {
          type: 'number',
          description: 'Stage order number',
        },
      },
      required: ['name', 'pipeline_id'],
    },
  },
  {
    name: 'update_stage',
    description: 'Update an existing stage',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Stage ID to update (required)',
        },
        name: {
          type: 'string',
          description: 'Stage name',
        },
        pipeline_id: {
          type: 'number',
          description: 'Pipeline ID',
        },
        deal_probability: {
          type: 'number',
          description: 'Deal success probability (0-100)',
        },
        rotten_days: {
          type: 'number',
          description: 'Number of days until deals are rotten',
        },
        rotten_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Whether rotten flag is enabled',
        },
        order_nr: {
          type: 'number',
          description: 'Stage order number',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_stage',
    description: 'Delete a stage from a pipeline',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Stage ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
];