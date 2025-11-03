import { Injectable } from "@nestjs/common";

@Injectable()
// Bad
export class StorageService {
    findAmazonS3File(filename: string) {
        // Do what you got do
    }
    findGCFile(filename: string) {
        // Do what you got do
    }
}

// Good
// Use an abstract class to provide a common structure for different implementations
// You have to implement each storage service using this

export abstract class StorageFetcher {
    abstract findFile(filename: string): any;
}