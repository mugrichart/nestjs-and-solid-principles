
import { Injectable } from "@nestjs/common";
import { StorageFetcher } from "./storage.service";

@Injectable()
export class StorageS3FetcherService implements StorageFetcher {
    async findFile(filename: string) {
        // specific implemenation
        return "the file content"
    }
}