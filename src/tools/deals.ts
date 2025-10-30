import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const dealTools: Tool[] = [
  {
    name: 'get_deals',
    description: 'Get a list of deals from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        start: {
          type: 'number',
          description: 'Pagination start (default: 0)',
        },
        limit: {
          type: 'number',
          description: 'Number of items to return (default: 100, max: 500)',
        },
        status: {
          type: 'string',
          enum: ['all_not_deleted', 'open', 'won', 'lost', 'deleted'],
          description: 'Filter by deal status',
        },
        filter_id: {
          type: 'number',
          description: 'Predefined filter ID',
        },
        user_id: {
          type: 'number',
          description: 'Filter by user ID',
        },
        person_id: {
          type: 'number',
          description: 'Filter by person ID',
        },
        org_id: {
          type: 'number',
          description: 'Filter by organization ID',
        },
      },
    },
  },
  {
    name: 'get_deal',
    description: 'Get a specific deal by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Deal ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'search_deals',
    description: 'Search for deals',
    inputSchema: {
      type: 'object',
      properties: {
        term: {
          type: 'string',
          description: 'Search term',
        },
        fields: {
          type: 'string',
          description: 'Comma-separated fields to search in',
        },
        exact_match: {
          type: 'boolean',
          description: 'Use exact match',
        },
        person_id: {
          type: 'number',
          description: 'Filter by person ID',
        },
        org_id: {
          type: 'number',
          description: 'Filter by organization ID',
        },
        start: {
          type: 'number',
          description: 'Pagination start',
        },
        limit: {
          type: 'number',
          description: 'Number of items to return',
        },
      },
      required: ['term'],
    },
  },
  {
    name: 'create_deal',
    description: 'Create a new deal in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Deal title (required)',
        },
        value: {
          type: 'number',
          description: 'Deal value',
        },
        currency: {
          type: 'string',
          description: 'Currency code (e.g., USD, EUR)',
        },
        user_id: {
          type: 'number',
          description: 'User ID who will own the deal',
        },
        person_id: {
          type: 'number',
          description: 'Person ID associated with the deal',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID associated with the deal',
        },
        stage_id: {
          type: 'number',
          description: 'Pipeline stage ID',
        },
        status: {
          type: 'string',
          enum: ['open', 'won', 'lost', 'deleted'],
          description: 'Deal status',
        },
        probability: {
          type: 'number',
          description: 'Deal success probability (0-100)',
        },
        lost_reason: {
          type: 'string',
          description: 'Reason why deal was lost',
        },
        visible_to: {
          type: 'string',
          enum: ['1', '3', '5', '7'],
          description: 'Visibility: 1=Owner & followers, 3=Entire company, 5=Owner\'s visibility group, 7=Owner\'s visibility group and sub-groups',
        },
        expected_close_date: {
          type: 'string',
          description: 'Expected close date (YYYY-MM-DD)',
        },
        pipeline_id: {
          type: 'number',
          description: 'Pipeline ID',
        },
      },
      required: ['title'],
    },
  },
  {
    name: 'update_deal',
    description: 'Update an existing deal in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Deal ID to update (required)',
        },
        title: {
          type: 'string',
          description: 'Deal title',
        },
        value: {
          type: 'number',
          description: 'Deal value',
        },
        currency: {
          type: 'string',
          description: 'Currency code',
        },
        user_id: {
          type: 'number',
          description: 'User ID who will own the deal',
        },
        person_id: {
          type: 'number',
          description: 'Person ID associated with the deal',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID associated with the deal',
        },
        stage_id: {
          type: 'number',
          description: 'Pipeline stage ID',
        },
        status: {
          type: 'string',
          enum: ['open', 'won', 'lost', 'deleted'],
          description: 'Deal status',
        },
        probability: {
          type: 'number',
          description: 'Deal success probability (0-100)',
        },
        lost_reason: {
          type: 'string',
          description: 'Reason why deal was lost',
        },
        visible_to: {
          type: 'string',
          enum: ['1', '3', '5', '7'],
          description: 'Visibility setting',
        },
        expected_close_date: {
          type: 'string',
          description: 'Expected close date (YYYY-MM-DD)',
        },
        pipeline_id: {
          type: 'number',
          description: 'Pipeline ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_deal',
    description: 'Delete a deal from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Deal ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'batch_create_deals',
    description: 'Create multiple deals in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        deals: {
          type: 'array',
          description: 'Array of deal objects to create',
          items: {
            type: 'object',
            properties: {
              title: {
                type: 'string',
                description: 'Deal title (required)',
              },
              value: {
                type: 'number',
                description: 'Deal value',
              },
              currency: {
                type: 'string',
                description: 'Currency code',
              },
              person_id: {
                type: 'number',
                description: 'Person ID',
              },
              org_id: {
                type: 'number',
                description: 'Organization ID',
              },
              stage_id: {
                type: 'number',
                description: 'Pipeline stage ID',
              },
            },
            required: ['title'],
          },
        },
      },
      required: ['deals'],
    },
  },
  {
    name: 'batch_update_deals',
    description: 'Update multiple deals in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        deals: {
          type: 'array',
          description: 'Array of deal objects to update (each must include id)',
          items: {
            type: 'object',
            properties: {
              id: {
                type: 'number',
                description: 'Deal ID (required)',
              },
              title: {
                type: 'string',
                description: 'Deal title',
              },
              value: {
                type: 'number',
                description: 'Deal value',
              },
              status: {
                type: 'string',
                description: 'Deal status',
              },
            },
            required: ['id'],
          },
        },
      },
      required: ['deals'],
    },
  },
  {
    name: 'batch_delete_deals',
    description: 'Delete multiple deals in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          description: 'Array of deal IDs to delete',
          items: {
            type: 'number',
          },
        },
      },
      required: ['ids'],
    },
  },
];