import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const organizationTools: Tool[] = [
  {
    name: 'get_organizations',
    description: 'Get a list of organizations from Pipedrive',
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
        user_id: {
          type: 'number',
          description: 'Filter by user ID',
        },
        filter_id: {
          type: 'number',
          description: 'Predefined filter ID',
        },
        first_char: {
          type: 'string',
          description: 'Filter by first letter of name',
        },
      },
    },
  },
  {
    name: 'get_organization',
    description: 'Get a specific organization by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Organization ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'search_organizations',
    description: 'Search for organizations',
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
    name: 'create_organization',
    description: 'Create a new organization in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Organization name (required)',
        },
        owner_id: {
          type: 'number',
          description: 'User ID who will own the organization',
        },
        visible_to: {
          type: 'string',
          enum: ['1', '3', '5', '7'],
          description: 'Visibility: 1=Owner & followers, 3=Entire company',
        },
        address: {
          type: 'string',
          description: 'Organization address',
        },
      },
      required: ['name'],
    },
  },
  {
    name: 'update_organization',
    description: 'Update an existing organization in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Organization ID to update (required)',
        },
        name: {
          type: 'string',
          description: 'Organization name',
        },
        owner_id: {
          type: 'number',
          description: 'User ID who will own the organization',
        },
        visible_to: {
          type: 'string',
          enum: ['1', '3', '5', '7'],
          description: 'Visibility setting',
        },
        address: {
          type: 'string',
          description: 'Organization address',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_organization',
    description: 'Delete an organization from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Organization ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'batch_create_organizations',
    description: 'Create multiple organizations in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        organizations: {
          type: 'array',
          description: 'Array of organization objects to create',
          items: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                description: 'Organization name (required)',
              },
              owner_id: {
                type: 'number',
                description: 'User ID',
              },
              address: {
                type: 'string',
                description: 'Address',
              },
            },
            required: ['name'],
          },
        },
      },
      required: ['organizations'],
    },
  },
  {
    name: 'batch_update_organizations',
    description: 'Update multiple organizations in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        organizations: {
          type: 'array',
          description: 'Array of organization objects to update (each must include id)',
          items: {
            type: 'object',
            properties: {
              id: {
                type: 'number',
                description: 'Organization ID (required)',
              },
              name: {
                type: 'string',
                description: 'Organization name',
              },
            },
            required: ['id'],
          },
        },
      },
      required: ['organizations'],
    },
  },
  {
    name: 'batch_delete_organizations',
    description: 'Delete multiple organizations in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          description: 'Array of organization IDs to delete',
          items: {
            type: 'number',
          },
        },
      },
      required: ['ids'],
    },
  },
];