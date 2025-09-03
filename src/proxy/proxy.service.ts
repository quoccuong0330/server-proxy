import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ProxyService {
  private targetUrl: string = '';

  /**
   * Thiết lập URL đích cho proxy
   */
  setTargetUrl(url: string): void {
    this.targetUrl = url;
  }

  /**
   * Lấy URL đích hiện tại
   */
  getTargetUrl(): string {
    return this.targetUrl;
  }

  /**
   * Thực hiện GET request đến URL đích
   */
  async getData(): Promise<any> {
    if (!this.targetUrl) {
      throw new HttpException(
        'Target URL chưa được thiết lập',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      const response = await axios.get(this.targetUrl);
      return response.data;
    } catch (error: any) {
      throw new HttpException(
        `Lỗi khi GET từ ${this.targetUrl}: ${error?.message || 'Lỗi không xác định'}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Thực hiện PATCH request đến URL đích
   */
  async patchData(data: any): Promise<any> {
    if (!this.targetUrl) {
      throw new HttpException(
        'Target URL chưa được thiết lập',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      const response = await axios.patch(this.targetUrl, data);
      return response.data;
    } catch (error: any) {
      throw new HttpException(
        `Lỗi khi PATCH đến ${this.targetUrl}: ${error?.message || 'Lỗi không xác định'}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
