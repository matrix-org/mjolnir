/*
Copyright 2026 The Matrix.org Foundation C.I.C.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import expect from "expect";

import { MAX_VIA_SERVERS, pickViaServers, serverNameFromAlias } from "../../src/utils";

describe("pickViaServers", function () {
    const manyServers = Array.from({ length: 500 }, (_, i) => `server${i}.example.org`);

    it("caps the number of servers", function () {
        const result = pickViaServers(manyServers);
        expect(result).toHaveLength(MAX_VIA_SERVERS);
        expect(result).toEqual(manyServers.slice(0, MAX_VIA_SERVERS));
    });

    it("returns short lists unchanged", function () {
        expect(pickViaServers(["a.org", "b.org"])).toEqual(["a.org", "b.org"]);
        expect(pickViaServers([])).toEqual([]);
    });

    it("deduplicates servers", function () {
        expect(pickViaServers(["a.org", "a.org", "b.org"])).toEqual(["a.org", "b.org"]);
    });

    it("puts preferred servers first if they are candidates", function () {
        const result = pickViaServers(manyServers, ["server400.example.org"]);
        expect(result).toHaveLength(MAX_VIA_SERVERS);
        expect(result[0]).toBe("server400.example.org");
        expect(result.slice(1)).toEqual(manyServers.slice(0, MAX_VIA_SERVERS - 1));
    });

    it("ignores preferred servers that are not candidates", function () {
        expect(pickViaServers(["a.org", "b.org"], ["c.org", undefined])).toEqual(["a.org", "b.org"]);
    });
});

describe("serverNameFromAlias", function () {
    it("extracts the server name", function () {
        expect(serverNameFromAlias("#room:example.org")).toBe("example.org");
        expect(serverNameFromAlias("#room:example.org:8448")).toBe("example.org:8448");
        expect(serverNameFromAlias("#room")).toBeUndefined();
    });
});
