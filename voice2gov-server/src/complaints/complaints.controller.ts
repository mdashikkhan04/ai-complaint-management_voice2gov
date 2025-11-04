import { Controller, Post, Body, Headers, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ComplaintsService } from './complaints.service';
import { CreateComplaintDto } from './dto/create-complaint.dto';

@Controller('api/complaints')
export class ComplaintsController {
    constructor(private readonly svc: ComplaintsService) { }

    @Post()
    @HttpCode(201)
    @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
    async create(@Body() dto: CreateComplaintDto, @Headers('x-api-key') apiKey: string) {
        if (!apiKey || apiKey !== process.env.APP_API_KEY) {
            return { success: false, message: 'Unauthorized' };
        }
        return await this.svc.enqueueComplaint(dto);
    }
}
