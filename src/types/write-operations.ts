/**
 * Type definitions for Pipedrive write operations (Create, Update, Delete)
 */

// ===== Deal Write Operations =====

export interface CreateDealPayload {
  title: string; // Required
  value?: number;
  currency?: string;
  user_id?: number;
  person_id?: number;
  org_id?: number;
  stage_id?: number;
  status?: 'open' | 'won' | 'lost' | 'deleted';
  probability?: number;
  lost_reason?: string;
  visible_to?: '1' | '3' | '5' | '7'; // 1 = Owner & followers, 3 = Entire company, 5 = Owner's visibility group, 7 = Owner's visibility group and sub-groups
  expected_close_date?: string;
  pipeline_id?: number;
  [key: string]: any; // Allow custom fields
}

export interface UpdateDealPayload {
  id: number; // Required for update
  title?: string;
  value?: number;
  currency?: string;
  user_id?: number;
  person_id?: number;
  org_id?: number;
  stage_id?: number;
  status?: 'open' | 'won' | 'lost' | 'deleted';
  probability?: number;
  lost_reason?: string;
  visible_to?: '1' | '3' | '5' | '7';
  expected_close_date?: string;
  pipeline_id?: number;
  [key: string]: any; // Allow custom fields
}

// ===== Person Write Operations =====

export interface CreatePersonPayload {
  name: string; // Required
  owner_id?: number;
  org_id?: number;
  email?: string | string[];
  phone?: string | string[];
  visible_to?: '1' | '3' | '5' | '7';
  add_time?: string;
  [key: string]: any; // Allow custom fields
}

export interface UpdatePersonPayload {
  id: number; // Required for update
  name?: string;
  owner_id?: number;
  org_id?: number;
  email?: string | string[];
  phone?: string | string[];
  visible_to?: '1' | '3' | '5' | '7';
  [key: string]: any; // Allow custom fields
}

// ===== Organization Write Operations =====

export interface CreateOrganizationPayload {
  name: string; // Required
  owner_id?: number;
  visible_to?: '1' | '3' | '5' | '7';
  address?: string;
  [key: string]: any; // Allow custom fields
}

export interface UpdateOrganizationPayload {
  id: number; // Required for update
  name?: string;
  owner_id?: number;
  visible_to?: '1' | '3' | '5' | '7';
  address?: string;
  [key: string]: any; // Allow custom fields
}

// ===== Activity Write Operations =====

export interface CreateActivityPayload {
  subject: string; // Required
  type: string; // Required (e.g., 'call', 'meeting', 'task', 'deadline', 'email', 'lunch')
  due_date?: string; // Format: YYYY-MM-DD
  due_time?: string; // Format: HH:MM
  duration?: string; // Format: HH:MM
  user_id?: number;
  deal_id?: number;
  person_id?: number;
  org_id?: number;
  note?: string;
  done?: 0 | 1;
  [key: string]: any; // Allow custom fields
}

export interface UpdateActivityPayload {
  id: number; // Required for update
  subject?: string;
  type?: string;
  due_date?: string;
  due_time?: string;
  duration?: string;
  user_id?: number;
  deal_id?: number;
  person_id?: number;
  org_id?: number;
  note?: string;
  done?: 0 | 1;
  [key: string]: any; // Allow custom fields
}

// ===== Note Write Operations =====

export interface CreateNotePayload {
  content: string; // Required
  user_id?: number;
  deal_id?: number;
  person_id?: number;
  org_id?: number;
  pinned_to_deal_flag?: 0 | 1;
  pinned_to_person_flag?: 0 | 1;
  pinned_to_organization_flag?: 0 | 1;
  [key: string]: any; // Allow custom fields
}

export interface UpdateNotePayload {
  id: number; // Required for update
  content?: string;
  deal_id?: number;
  person_id?: number;
  org_id?: number;
  pinned_to_deal_flag?: 0 | 1;
  pinned_to_person_flag?: 0 | 1;
  pinned_to_organization_flag?: 0 | 1;
  [key: string]: any; // Allow custom fields
}

// ===== Pipeline Write Operations =====

export interface CreatePipelinePayload {
  name: string; // Required
  deal_probability?: 0 | 1;
  order_nr?: number;
  active?: boolean;
  [key: string]: any;
}

export interface UpdatePipelinePayload {
  id: number; // Required for update
  name?: string;
  deal_probability?: 0 | 1;
  order_nr?: number;
  active?: boolean;
  [key: string]: any;
}

// ===== Stage Write Operations =====

export interface CreateStagePayload {
  name: string; // Required
  pipeline_id: number; // Required
  deal_probability?: number;
  rotten_days?: number;
  rotten_flag?: 0 | 1;
  order_nr?: number;
  [key: string]: any;
}

export interface UpdateStagePayload {
  id: number; // Required for update
  name?: string;
  pipeline_id?: number;
  deal_probability?: number;
  rotten_days?: number;
  rotten_flag?: 0 | 1;
  order_nr?: number;
  [key: string]: any;
}

// ===== Batch Operations =====

export interface BatchRequest {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  data?: any;
}

export interface BatchResponse<T> {
  success: boolean;
  results?: T[];
  errors?: string[];
  partial_success?: boolean; // True if some operations succeeded and some failed
  successful_count?: number;
  failed_count?: number;
}

// ===== Delete Operations =====

export interface DeletePayload {
  id: number; // Required
}

export interface BatchDeletePayload {
  ids: number[]; // Required - array of IDs to delete
}

// ===== Generic Write Response =====

export interface WriteOperationResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  error_info?: string;
  validation_errors?: Array<{
    field: string;
    message: string;
  }>;
}
