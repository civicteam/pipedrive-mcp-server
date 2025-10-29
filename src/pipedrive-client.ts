import axios, { AxiosInstance, AxiosError } from 'axios';

export interface PipedriveConfig {
  apiToken: string;
  baseUrl?: string;
}

export interface PipedriveResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  error_info?: string;
  additional_data?: {
    pagination?: {
      start: number;
      limit: number;
      more_items_in_collection: boolean;
      next_start?: number;
    };
  };
}

export interface Deal {
  id: number;
  title: string;
  value?: number;
  currency?: string;
  user_id?: number;
  person_id?: number;
  org_id?: number;
  stage_id?: number;
  status?: string;
  probability?: number;
  lost_reason?: string;
  visible_to?: string;
  add_time?: string;
  update_time?: string;
  stage_change_time?: string;
  active?: boolean;
  deleted?: boolean;
  expected_close_date?: string;
  close_time?: string;
  pipeline_id?: number;
  won_time?: string;
  lost_time?: string;
  products_count?: number;
  files_count?: number;
  notes_count?: number;
  followers_count?: number;
  email_messages_count?: number;
  activities_count?: number;
  done_activities_count?: number;
  undone_activities_count?: number;
  [key: string]: any;
}

export interface Person {
  id: number;
  name: string;
  first_name?: string;
  last_name?: string;
  org_id?: number;
  org_name?: string;
  email?: Array<{ value: string; primary: boolean; label: string }>;
  phone?: Array<{ value: string; primary: boolean; label: string }>;
  visible_to?: string;
  add_time?: string;
  update_time?: string;
  active_flag?: boolean;
  owner_id?: number;
  label?: number;
  picture_id?: number;
  [key: string]: any;
}

export interface Organization {
  id: number;
  name: string;
  owner_id?: number;
  visible_to?: string;
  add_time?: string;
  update_time?: string;
  active_flag?: boolean;
  address?: string;
  cc_email?: string;
  label?: number;
  [key: string]: any;
}

export interface Pipeline {
  id: number;
  name: string;
  url_title?: string;
  order_nr?: number;
  active?: boolean;
  deal_probability?: boolean;
  add_time?: string;
  update_time?: string;
  selected?: boolean;
  [key: string]: any;
}

export interface Stage {
  id: number;
  order_nr: number;
  name: string;
  active_flag: boolean;
  deal_probability?: number;
  pipeline_id: number;
  pipeline_name?: string;
  add_time?: string;
  update_time?: string;
  [key: string]: any;
}

export interface Activity {
  id: number;
  company_id?: number;
  user_id?: number;
  done?: boolean;
  type: string;
  reference_type?: string;
  reference_id?: number;
  due_date?: string;
  due_time?: string;
  duration?: string;
  add_time?: string;
  marked_as_done_time?: string;
  last_notification_time?: string;
  last_notification_user_id?: number;
  notification_language_id?: number;
  subject?: string;
  public_description?: string;
  org_id?: number;
  person_id?: number;
  deal_id?: number;
  active_flag?: boolean;
  update_time?: string;
  update_user_id?: number;
  source_timezone?: string;
  [key: string]: any;
}

export interface Note {
  id: number;
  user_id?: number;
  deal_id?: number;
  person_id?: number;
  org_id?: number;
  content: string;
  add_time?: string;
  update_time?: string;
  active_flag?: boolean;
  pinned_to_deal_flag?: boolean;
  pinned_to_person_flag?: boolean;
  pinned_to_organization_flag?: boolean;
  [key: string]: any;
}

export interface User {
  id: number;
  name: string;
  email: string;
  active_flag: boolean;
  is_admin?: number;
  role_id?: number;
  timezone_name?: string;
  timezone_offset?: string;
  locale?: string;
  lang?: number;
  created?: string;
  modified?: string;
  default_currency?: string;
  phone?: string;
  company_id?: number;
  company_name?: string;
  company_domain?: string;
  [key: string]: any;
}

export interface SearchResult {
  result_score?: number;
  item: {
    id: number;
    type: string;
    title?: string;
    name?: string;
    value?: number;
    currency?: string;
    status?: string;
    visible_to?: string;
    owner?: {
      id: number;
    };
    person?: {
      id: number;
      name: string;
    };
    organization?: {
      id: number;
      name: string;
    };
    custom_fields?: string[];
    notes?: string[];
    [key: string]: any;
  };
}

export class PipedriveClient {
  private client: AxiosInstance;
  private apiToken: string;

  constructor(config: PipedriveConfig) {
    this.apiToken = config.apiToken;
    const baseUrl = config.baseUrl || 'https://api.pipedrive.com/v1';

    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      config.params = {
        ...config.params,
        api_token: this.apiToken,
      };
      return config;
    });
  }

  private async handleRequest<T>(request: Promise<any>): Promise<PipedriveResponse<T>> {
    try {
      const response = await request;
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return {
          success: false,
          error: error.message,
          error_info: error.response?.data?.error || error.response?.statusText,
        };
      }
      return {
        success: false,
        error: 'An unexpected error occurred',
      };
    }
  }

  // Generic POST method for creating resources
  async post<T>(path: string, data: any): Promise<PipedriveResponse<T>> {
    return this.handleRequest<T>(
      this.client.post(path, data)
    );
  }

  // Generic PUT method for updating resources
  async put<T>(path: string, data: any): Promise<PipedriveResponse<T>> {
    return this.handleRequest<T>(
      this.client.put(path, data)
    );
  }

  // Generic DELETE method for removing resources
  async delete<T>(path: string): Promise<PipedriveResponse<T>> {
    return this.handleRequest<T>(
      this.client.delete(path)
    );
  }

  // Batch request method for multiple operations
  async batchRequest<T>(requests: Array<{
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    data?: any;
  }>): Promise<PipedriveResponse<T[]>> {
    try {
      const promises = requests.map(req => {
        switch (req.method) {
          case 'GET':
            return this.client.get(req.path);
          case 'POST':
            return this.client.post(req.path, req.data);
          case 'PUT':
            return this.client.put(req.path, req.data);
          case 'DELETE':
            return this.client.delete(req.path);
          default:
            throw new Error(`Unsupported method: ${req.method}`);
        }
      });

      const responses = await Promise.allSettled(promises);
      const results: T[] = [];
      const errors: string[] = [];

      responses.forEach((response, index) => {
        if (response.status === 'fulfilled') {
          results.push(response.value.data?.data);
        } else {
          errors.push(`Request ${index + 1} failed: ${response.reason.message}`);
        }
      });

      return {
        success: errors.length === 0,
        data: results,
        error: errors.length > 0 ? errors.join('; ') : undefined,
      };
    } catch (error) {
      if (error instanceof AxiosError) {
        return {
          success: false,
          error: error.message,
          error_info: error.response?.data?.error || error.response?.statusText,
        };
      }
      return {
        success: false,
        error: 'An unexpected error occurred during batch request',
      };
    }
  }

  async getDeals(params?: {
    start?: number;
    limit?: number;
    status?: 'all_not_deleted' | 'open' | 'won' | 'lost' | 'deleted';
    filter_id?: number;
    user_id?: number;
    person_id?: number;
    org_id?: number;
  }): Promise<PipedriveResponse<Deal[]>> {
    return this.handleRequest<Deal[]>(
      this.client.get('/deals', { params })
    );
  }

  async getDeal(id: number): Promise<PipedriveResponse<Deal>> {
    return this.handleRequest<Deal>(
      this.client.get(`/deals/${id}`)
    );
  }

  async searchDeals(term: string, params?: {
    fields?: string;
    exact_match?: boolean;
    person_id?: number;
    org_id?: number;
    start?: number;
    limit?: number;
  }): Promise<PipedriveResponse<SearchResult[]>> {
    return this.handleRequest<SearchResult[]>(
      this.client.get('/deals/search', {
        params: { term, ...params }
      })
    );
  }

  async getPersons(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
    filter_id?: number;
    first_char?: string;
  }): Promise<PipedriveResponse<Person[]>> {
    return this.handleRequest<Person[]>(
      this.client.get('/persons', { params })
    );
  }

  async getPerson(id: number): Promise<PipedriveResponse<Person>> {
    return this.handleRequest<Person>(
      this.client.get(`/persons/${id}`)
    );
  }

  async searchPersons(term: string, params?: {
    fields?: string;
    exact_match?: boolean;
    org_id?: number;
    start?: number;
    limit?: number;
  }): Promise<PipedriveResponse<SearchResult[]>> {
    return this.handleRequest<SearchResult[]>(
      this.client.get('/persons/search', {
        params: { term, ...params }
      })
    );
  }

  async getOrganizations(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
    filter_id?: number;
    first_char?: string;
  }): Promise<PipedriveResponse<Organization[]>> {
    return this.handleRequest<Organization[]>(
      this.client.get('/organizations', { params })
    );
  }

  async getOrganization(id: number): Promise<PipedriveResponse<Organization>> {
    return this.handleRequest<Organization>(
      this.client.get(`/organizations/${id}`)
    );
  }

  async searchOrganizations(term: string, params?: {
    fields?: string;
    exact_match?: boolean;
    start?: number;
    limit?: number;
  }): Promise<PipedriveResponse<SearchResult[]>> {
    return this.handleRequest<SearchResult[]>(
      this.client.get('/organizations/search', {
        params: { term, ...params }
      })
    );
  }

  async getPipelines(): Promise<PipedriveResponse<Pipeline[]>> {
    return this.handleRequest<Pipeline[]>(
      this.client.get('/pipelines')
    );
  }

  async getPipeline(id: number): Promise<PipedriveResponse<Pipeline>> {
    return this.handleRequest<Pipeline>(
      this.client.get(`/pipelines/${id}`)
    );
  }

  async getStages(pipeline_id?: number): Promise<PipedriveResponse<Stage[]>> {
    return this.handleRequest<Stage[]>(
      this.client.get('/stages', { params: { pipeline_id } })
    );
  }

  async getStage(id: number): Promise<PipedriveResponse<Stage>> {
    return this.handleRequest<Stage>(
      this.client.get(`/stages/${id}`)
    );
  }

  async getActivities(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
    filter_id?: number;
    type?: string;
    done?: 0 | 1;
  }): Promise<PipedriveResponse<Activity[]>> {
    return this.handleRequest<Activity[]>(
      this.client.get('/activities', { params })
    );
  }

  async getActivity(id: number): Promise<PipedriveResponse<Activity>> {
    return this.handleRequest<Activity>(
      this.client.get(`/activities/${id}`)
    );
  }

  async getNotes(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
    deal_id?: number;
    person_id?: number;
    org_id?: number;
    pinned_to_deal_flag?: 0 | 1;
    pinned_to_person_flag?: 0 | 1;
    pinned_to_organization_flag?: 0 | 1;
  }): Promise<PipedriveResponse<Note[]>> {
    return this.handleRequest<Note[]>(
      this.client.get('/notes', { params })
    );
  }

  async getNote(id: number): Promise<PipedriveResponse<Note>> {
    return this.handleRequest<Note>(
      this.client.get(`/notes/${id}`)
    );
  }

  async searchItems(term: string, params?: {
    item_types?: string;
    fields?: string;
    search_for_related_items?: boolean;
    exact_match?: boolean;
    include_fields?: string;
    start?: number;
    limit?: number;
  }): Promise<PipedriveResponse<SearchResult[]>> {
    return this.handleRequest<SearchResult[]>(
      this.client.get('/itemSearch', {
        params: { term, ...params }
      })
    );
  }

  async getUsers(params?: {
    start?: number;
    limit?: number;
  }): Promise<PipedriveResponse<User[]>> {
    return this.handleRequest<User[]>(
      this.client.get('/users', { params })
    );
  }

  async getUser(id: number): Promise<PipedriveResponse<User>> {
    return this.handleRequest<User>(
      this.client.get(`/users/${id}`)
    );
  }

  async getCurrentUser(): Promise<PipedriveResponse<User>> {
    return this.handleRequest<User>(
      this.client.get('/users/me')
    );
  }

  // Generic method to make raw requests to Pipedrive API
  async makeRequest(path: string, params?: any): Promise<PipedriveResponse<any>> {
    if (path.includes('?')) {
      // Path already has query params, just append api_token
      const separator = path.includes('api_token') ? '&' : '&';
      path += `${separator}api_token=${this.apiToken}`;
    } else if (params) {
      // Use existing params handling
      return this.handleRequest<any>(
        this.client.get(path, { params })
      );
    }
    
    return this.handleRequest<any>(
      this.client.get(path)
    );
  }

  // Token-optimized methods
  async getDealsOptimized(params?: {
    start?: number;
    limit?: number;
    status?: 'all_not_deleted' | 'open' | 'won' | 'lost' | 'deleted';
    user_id?: number;
  }): Promise<PipedriveResponse<any[]>> {
    // Limit to max 50 items for optimization
    const safeParams = {
      ...params,
      limit: Math.min(params?.limit || 20, 50)
    };
    return this.getDeals(safeParams);
  }

  async getPersonsOptimized(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
  }): Promise<PipedriveResponse<any[]>> {
    const safeParams = {
      ...params,
      limit: Math.min(params?.limit || 20, 50)
    };
    return this.getPersons(safeParams);
  }

  async getOrganizationsOptimized(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
  }): Promise<PipedriveResponse<any[]>> {
    const safeParams = {
      ...params,
      limit: Math.min(params?.limit || 20, 50)
    };
    return this.getOrganizations(safeParams);
  }

  async getActivitiesOptimized(params?: {
    start?: number;
    limit?: number;
    user_id?: number;
    done?: boolean;
  }): Promise<PipedriveResponse<any[]>> {
    const { done, ...otherParams } = params || {};
    const safeParams = {
      ...otherParams,
      limit: Math.min(params?.limit || 20, 50),
      done: done !== undefined ? (done ? 1 : 0) as 0 | 1 : undefined
    };
    return this.getActivities(safeParams);
  }

  async getOverview(params?: {
    include_recent_deals?: boolean;
    include_recent_activities?: boolean;
    user_id?: number;
  }): Promise<PipedriveResponse<any>> {
    const { 
      include_recent_deals = true, 
      include_recent_activities = true,
      user_id 
    } = params || {};

    const overview: any = {
      timestamp: new Date().toISOString(),
      user_filter: user_id || null,
    };

    try {
      // Get recent deals (limited to 5)
      if (include_recent_deals) {
        const dealsResponse = await this.getDeals({ 
          limit: 5, 
          user_id,
          status: 'open' 
        });
        overview.recent_deals = {
          count: dealsResponse.additional_data?.pagination?.more_items_in_collection ? '5+' : dealsResponse.data?.length || 0,
          items: dealsResponse.data?.slice(0, 5).map((deal: any) => ({
            id: deal.id,
            title: deal.title,
            value: deal.value,
            currency: deal.currency,
            status: deal.status,
            user_id: deal.user_id,
          })) || []
        };
      }

      // Get recent activities (limited to 5)
      if (include_recent_activities) {
        const activitiesResponse = await this.getActivities({ 
          limit: 5, 
          user_id 
        });
        overview.recent_activities = {
          count: activitiesResponse.additional_data?.pagination?.more_items_in_collection ? '5+' : activitiesResponse.data?.length || 0,
          items: activitiesResponse.data?.slice(0, 5).map((activity: any) => ({
            id: activity.id,
            type: activity.type,
            subject: activity.subject,
            done: activity.done,
            due_date: activity.due_date,
            user_id: activity.user_id,
          })) || []
        };
      }

      return {
        success: true,
        data: overview,
        additional_data: {
          optimization: {
            applied: true,
            note: 'This is a token-optimized overview with limited data'
          }
        }
      } as PipedriveResponse<any>;

    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async searchItemsOptimized(term: string, params?: {
    item_types?: string;
    limit?: number;
  }): Promise<PipedriveResponse<any[]>> {
    const safeParams = {
      ...params,
      limit: Math.min(params?.limit || 10, 20)
    };
    return this.searchItems(term, safeParams);
  }

  // Quarterly analysis methods
  async getCurrentQuarterDeals(params?: {
    status?: 'all_not_deleted' | 'open' | 'won' | 'lost';
    user_id?: number;
    limit?: number;
  }): Promise<PipedriveResponse<any[]>> {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    
    // Determine current quarter dates
    let startDate: string, endDate: string;
    if (month >= 1 && month <= 3) {
      startDate = `${year}-01-01`;
      endDate = `${year}-03-31`;
    } else if (month >= 4 && month <= 6) {
      startDate = `${year}-04-01`;
      endDate = `${year}-06-30`;
    } else if (month >= 7 && month <= 9) {
      startDate = `${year}-07-01`;
      endDate = `${year}-09-30`;
    } else {
      startDate = `${year}-10-01`;
      endDate = `${year}-12-31`;
    }

    // Get deals within current quarter date range
    const response = await this.handleRequest<Deal[]>(
      this.client.get('/deals', {
        params: {
          ...params,
          start: 0,
          limit: Math.min(params?.limit || 50, 100),
          // Note: Pipedrive API filtering by date might need to be done client-side
        }
      })
    );

    // Filter deals by current quarter (client-side filtering since Pipedrive API date filtering is limited)
    if (response.success && response.data) {
      const quarterDeals = response.data.filter(deal => {
        if (!deal.add_time) return false;
        const dealDate = new Date(deal.add_time).toISOString().split('T')[0];
        return dealDate >= startDate && dealDate <= endDate;
      });

      return {
        ...response,
        data: quarterDeals,
        additional_data: {
          ...response.additional_data,
          quarter_filter: {
            start_date: startDate,
            end_date: endDate,
            quarter: `Q${Math.ceil(month / 3)} ${year}`,
            total_filtered: quarterDeals.length,
            original_count: response.data.length
          }
        } as any
      };
    }

    return response;
  }

  async getQuarterSummary(quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'current' = 'current', year?: number, user_id?: number): Promise<PipedriveResponse<any>> {
    const currentYear = year || new Date().getFullYear();
    const now = new Date();
    
    // Determine quarter dates
    let targetQuarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
    let startDate: string, endDate: string;
    
    if (quarter === 'current') {
      const month = now.getMonth() + 1;
      if (month >= 1 && month <= 3) {
        targetQuarter = 'Q1';
        startDate = `${currentYear}-01-01`;
        endDate = `${currentYear}-03-31`;
      } else if (month >= 4 && month <= 6) {
        targetQuarter = 'Q2';
        startDate = `${currentYear}-04-01`;
        endDate = `${currentYear}-06-30`;
      } else if (month >= 7 && month <= 9) {
        targetQuarter = 'Q3';
        startDate = `${currentYear}-07-01`;
        endDate = `${currentYear}-09-30`;
      } else {
        targetQuarter = 'Q4';
        startDate = `${currentYear}-10-01`;
        endDate = `${currentYear}-12-31`;
      }
    } else {
      targetQuarter = quarter;
      const quarters = {
        Q1: { start: `${currentYear}-01-01`, end: `${currentYear}-03-31` },
        Q2: { start: `${currentYear}-04-01`, end: `${currentYear}-06-30` },
        Q3: { start: `${currentYear}-07-01`, end: `${currentYear}-09-30` },
        Q4: { start: `${currentYear}-10-01`, end: `${currentYear}-12-31` },
      };
      startDate = quarters[quarter].start;
      endDate = quarters[quarter].end;
    }

    try {
      // Get deals for the quarter
      const dealsResponse = await this.getDeals({ limit: 500, user_id });
      
      // Filter by quarter (client-side)
      const quarterDeals = dealsResponse.data?.filter(deal => {
        if (!deal.add_time) return false;
        const dealDate = new Date(deal.add_time).toISOString().split('T')[0];
        return dealDate >= startDate && dealDate <= endDate;
      }) || [];

      // Calculate metrics
      const totalValue = quarterDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);
      const wonDeals = quarterDeals.filter(deal => deal.status === 'won');
      const openDeals = quarterDeals.filter(deal => deal.status === 'open');
      const lostDeals = quarterDeals.filter(deal => deal.status === 'lost');
      const wonValue = wonDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);
      const pipelineValue = openDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);

      const summary = {
        quarter: `${targetQuarter} ${currentYear}`,
        date_range: { start: startDate, end: endDate },
        current_date: now.toISOString().split('T')[0],
        is_current_quarter: quarter === 'current',
        metrics: {
          total_deals: quarterDeals.length,
          total_value: totalValue,
          won_deals: wonDeals.length,
          won_value: wonValue,
          open_deals: openDeals.length,
          pipeline_value: pipelineValue,
          lost_deals: lostDeals.length,
          win_rate: quarterDeals.length > 0 ? (wonDeals.length / quarterDeals.length * 100).toFixed(1) + '%' : '0%',
        },
        top_deals: quarterDeals
          .sort((a, b) => (b.value || 0) - (a.value || 0))
          .slice(0, 5)
          .map(deal => ({
            id: deal.id,
            title: deal.title,
            value: deal.value,
            status: deal.status,
            user_id: deal.user_id
          }))
      };

      return {
        success: true,
        data: summary,
        additional_data: {
          quarter_analysis: true,
          date_context_applied: true
        } as any
      };

    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // ===== Write Operations for Deals =====

  async createDeal(data: any): Promise<PipedriveResponse<Deal>> {
    return this.post<Deal>('/deals', data);
  }

  async updateDeal(id: number, data: any): Promise<PipedriveResponse<Deal>> {
    return this.put<Deal>(`/deals/${id}`, data);
  }

  async deleteDeal(id: number): Promise<PipedriveResponse<Deal>> {
    return this.delete<Deal>(`/deals/${id}`);
  }

  async batchCreateDeals(deals: any[]): Promise<PipedriveResponse<Deal[]>> {
    const requests = deals.map(deal => ({
      method: 'POST' as const,
      path: '/deals',
      data: deal,
    }));
    return this.batchRequest<Deal>(requests);
  }

  async batchUpdateDeals(deals: Array<{ id: number; [key: string]: any }>): Promise<PipedriveResponse<Deal[]>> {
    const requests = deals.map(deal => {
      const { id, ...updateData } = deal;
      return {
        method: 'PUT' as const,
        path: `/deals/${id}`,
        data: updateData,
      };
    });
    return this.batchRequest<Deal>(requests);
  }

  async batchDeleteDeals(ids: number[]): Promise<PipedriveResponse<Deal[]>> {
    const requests = ids.map(id => ({
      method: 'DELETE' as const,
      path: `/deals/${id}`,
    }));
    return this.batchRequest<Deal>(requests);
  }

  // ===== Write Operations for Persons =====

  async createPerson(data: any): Promise<PipedriveResponse<Person>> {
    return this.post<Person>('/persons', data);
  }

  async updatePerson(id: number, data: any): Promise<PipedriveResponse<Person>> {
    return this.put<Person>(`/persons/${id}`, data);
  }

  async deletePerson(id: number): Promise<PipedriveResponse<Person>> {
    return this.delete<Person>(`/persons/${id}`);
  }

  async batchCreatePersons(persons: any[]): Promise<PipedriveResponse<Person[]>> {
    const requests = persons.map(person => ({
      method: 'POST' as const,
      path: '/persons',
      data: person,
    }));
    return this.batchRequest<Person>(requests);
  }

  async batchUpdatePersons(persons: Array<{ id: number; [key: string]: any }>): Promise<PipedriveResponse<Person[]>> {
    const requests = persons.map(person => {
      const { id, ...updateData } = person;
      return {
        method: 'PUT' as const,
        path: `/persons/${id}`,
        data: updateData,
      };
    });
    return this.batchRequest<Person>(requests);
  }

  async batchDeletePersons(ids: number[]): Promise<PipedriveResponse<Person[]>> {
    const requests = ids.map(id => ({
      method: 'DELETE' as const,
      path: `/persons/${id}`,
    }));
    return this.batchRequest<Person>(requests);
  }

  // ===== Write Operations for Organizations =====

  async createOrganization(data: any): Promise<PipedriveResponse<Organization>> {
    return this.post<Organization>('/organizations', data);
  }

  async updateOrganization(id: number, data: any): Promise<PipedriveResponse<Organization>> {
    return this.put<Organization>(`/organizations/${id}`, data);
  }

  async deleteOrganization(id: number): Promise<PipedriveResponse<Organization>> {
    return this.delete<Organization>(`/organizations/${id}`);
  }

  async batchCreateOrganizations(organizations: any[]): Promise<PipedriveResponse<Organization[]>> {
    const requests = organizations.map(org => ({
      method: 'POST' as const,
      path: '/organizations',
      data: org,
    }));
    return this.batchRequest<Organization>(requests);
  }

  async batchUpdateOrganizations(organizations: Array<{ id: number; [key: string]: any }>): Promise<PipedriveResponse<Organization[]>> {
    const requests = organizations.map(org => {
      const { id, ...updateData } = org;
      return {
        method: 'PUT' as const,
        path: `/organizations/${id}`,
        data: updateData,
      };
    });
    return this.batchRequest<Organization>(requests);
  }

  async batchDeleteOrganizations(ids: number[]): Promise<PipedriveResponse<Organization[]>> {
    const requests = ids.map(id => ({
      method: 'DELETE' as const,
      path: `/organizations/${id}`,
    }));
    return this.batchRequest<Organization>(requests);
  }

  // ===== Write Operations for Activities =====

  async createActivity(data: any): Promise<PipedriveResponse<Activity>> {
    return this.post<Activity>('/activities', data);
  }

  async updateActivity(id: number, data: any): Promise<PipedriveResponse<Activity>> {
    return this.put<Activity>(`/activities/${id}`, data);
  }

  async deleteActivity(id: number): Promise<PipedriveResponse<Activity>> {
    return this.delete<Activity>(`/activities/${id}`);
  }

  async markActivityDone(id: number): Promise<PipedriveResponse<Activity>> {
    return this.put<Activity>(`/activities/${id}`, { done: 1 });
  }

  async batchCreateActivities(activities: any[]): Promise<PipedriveResponse<Activity[]>> {
    const requests = activities.map(activity => ({
      method: 'POST' as const,
      path: '/activities',
      data: activity,
    }));
    return this.batchRequest<Activity>(requests);
  }

  async batchUpdateActivities(activities: Array<{ id: number; [key: string]: any }>): Promise<PipedriveResponse<Activity[]>> {
    const requests = activities.map(activity => {
      const { id, ...updateData } = activity;
      return {
        method: 'PUT' as const,
        path: `/activities/${id}`,
        data: updateData,
      };
    });
    return this.batchRequest<Activity>(requests);
  }

  async batchDeleteActivities(ids: number[]): Promise<PipedriveResponse<Activity[]>> {
    const requests = ids.map(id => ({
      method: 'DELETE' as const,
      path: `/activities/${id}`,
    }));
    return this.batchRequest<Activity>(requests);
  }

  // ===== Write Operations for Notes =====

  async createNote(data: any): Promise<PipedriveResponse<Note>> {
    return this.post<Note>('/notes', data);
  }

  async updateNote(id: number, data: any): Promise<PipedriveResponse<Note>> {
    return this.put<Note>(`/notes/${id}`, data);
  }

  async deleteNote(id: number): Promise<PipedriveResponse<Note>> {
    return this.delete<Note>(`/notes/${id}`);
  }

  async batchCreateNotes(notes: any[]): Promise<PipedriveResponse<Note[]>> {
    const requests = notes.map(note => ({
      method: 'POST' as const,
      path: '/notes',
      data: note,
    }));
    return this.batchRequest<Note>(requests);
  }

  async batchUpdateNotes(notes: Array<{ id: number; [key: string]: any }>): Promise<PipedriveResponse<Note[]>> {
    const requests = notes.map(note => {
      const { id, ...updateData } = note;
      return {
        method: 'PUT' as const,
        path: `/notes/${id}`,
        data: updateData,
      };
    });
    return this.batchRequest<Note>(requests);
  }

  async batchDeleteNotes(ids: number[]): Promise<PipedriveResponse<Note[]>> {
    const requests = ids.map(id => ({
      method: 'DELETE' as const,
      path: `/notes/${id}`,
    }));
    return this.batchRequest<Note>(requests);
  }

  // ===== Write Operations for Pipelines =====

  async createPipeline(data: any): Promise<PipedriveResponse<Pipeline>> {
    return this.post<Pipeline>('/pipelines', data);
  }

  async updatePipeline(id: number, data: any): Promise<PipedriveResponse<Pipeline>> {
    return this.put<Pipeline>(`/pipelines/${id}`, data);
  }

  async deletePipeline(id: number): Promise<PipedriveResponse<Pipeline>> {
    return this.delete<Pipeline>(`/pipelines/${id}`);
  }

  // ===== Write Operations for Stages =====

  async createStage(data: any): Promise<PipedriveResponse<Stage>> {
    return this.post<Stage>('/stages', data);
  }

  async updateStage(id: number, data: any): Promise<PipedriveResponse<Stage>> {
    return this.put<Stage>(`/stages/${id}`, data);
  }

  async deleteStage(id: number): Promise<PipedriveResponse<Stage>> {
    return this.delete<Stage>(`/stages/${id}`);
  }
}