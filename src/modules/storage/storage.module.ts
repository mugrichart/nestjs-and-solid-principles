import { StorageController } from "./storage.controller";
import { StorageFetcher, StorageService } from "./storage.service";
import { StorageCSFetcherService } from "./storage-cs-fetcher.service";
import { StorageS3FetcherService } from "./storage-s3-fetcher.service";
import { Module } from "@nestjs/common";

@Module({
    controllers: [StorageController],
    providers: [
        {
            provide: StorageFetcher,
            useClass: StorageS3FetcherService
        }
    ]
})

export class StorageModule {}