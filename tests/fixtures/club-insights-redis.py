"""Isolated Redis command interpreter over stdin, never binds a socket."""
import json, sys, fakeredis
r = fakeredis.FakeRedis(decode_responses=True)
for line in sys.stdin:
    rows = []
    for command in json.loads(line):
        try:
            result = r.execute_command(*command)
            if isinstance(result, dict):
                result = [item for pair in result.items() for item in pair]
            elif isinstance(result, tuple) and isinstance(result[1], dict):
                result = [result[0], [item for pair in result[1].items() for item in pair]]
            elif isinstance(result, set):
                result = sorted(result)
            elif command[0] == "SET" and result is True:
                result = "OK"
            rows.append({"result": result})
        except Exception as error:
            rows.append({"error": str(error)})
    print(json.dumps(rows), flush=True)
