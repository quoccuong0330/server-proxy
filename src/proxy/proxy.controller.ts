import {
  Controller,
  Get,
  Patch,
  Post,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProxyService } from './proxy.service';

@Controller('proxy')
export class ProxyController {
  constructor(private readonly proxyService: ProxyService) {}

  /**
   * Thiết lập URL đích cho proxy
   */
  @Post('set-url')
  @HttpCode(HttpStatus.OK)
  setTargetUrl(@Body() body: { url: string }) {
    if (!body.url) {
      return {
        success: false,
        message: 'URL không được để trống',
      };
    }

    this.proxyService.setTargetUrl(body.url);
    return {
      success: true,
      message: `Đã thiết lập target URL: ${body.url}`,
    };
  }

  /**
   * Lấy URL đích hiện tại
   */
  @Get('target-url')
  getTargetUrl() {
    const targetUrl = this.proxyService.getTargetUrl();
    return {
      targetUrl: targetUrl || 'Chưa thiết lập',
    };
  }

  /**
   * Thực hiện GET request đến URL đích
   */
  @Get('get')
  async getData() {
    return await this.proxyService.getData();
  }

  /**
   * Thực hiện PATCH request đến URL đích
   */
  @Patch('patch')
  async patchData(@Body() data: any) {
    return await this.proxyService.patchData(data);
  }
}
