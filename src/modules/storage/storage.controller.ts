import { Controller, Get, Param } from "@nestjs/common";
import { StorageFetcher } from "./storage.service";

@Controller("/storage")
export class StorageController {
    constructor(private storageService: StorageFetcher) {}

    @Get("/file/:filename")
    badGetFile(@Param("filename") filename: string) {
        // return this.storageService.findAmazonS3File(filename)
    }

    // Good
    @Get("/file/:filename")
    getFile(@Param("filename") filename: string) {
        return this.storageService.findFile(filename)
    }
}