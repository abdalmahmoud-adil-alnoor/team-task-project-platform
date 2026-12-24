#!/usr/bin/env python3
"""Command line entry point.

Team Task and Project Management Platform
Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).

Examples:
  python3 app.py serve --port 8000
  python3 app.py seed
  python3 app.py analytics
"""
import argparse
import json

from taskplatform.seed import seed_demo
from taskplatform.server import serve
from taskplatform.service import Platform


def main():
    parser = argparse.ArgumentParser(
        description="Team Task and Project Management Platform by Abdalmahmoud Adil Alnoor Suliman")
    parser.add_argument("--db", default="data/platform.db", help="SQLite database path")
    sub = parser.add_subparsers(dest="command")
    serve_parser = sub.add_parser("serve", help="Start the web platform")
    serve_parser.add_argument("--host", default="127.0.0.1")
    serve_parser.add_argument("--port", type=int, default=8000)
    serve_parser.add_argument("--no-seed", action="store_true", help="Do not add demo data")
    sub.add_parser("seed", help="Add clearly labelled fictional demo data")
    sub.add_parser("analytics", help="Print productivity analytics as JSON")
    sub.add_parser("init", help="Create the database schema only")
    args = parser.parse_args()
    command = args.command or "serve"
    if command == "serve":
        host = getattr(args, "host", "127.0.0.1")
        port = getattr(args, "port", 8000)
        serve(args.db, host, port, seed=not getattr(args, "no_seed", False))
    elif command == "seed":
        platform = Platform(args.db)
        print(json.dumps(seed_demo(platform), ensure_ascii=False, indent=2))
        platform.close()
    elif command == "analytics":
        platform = Platform(args.db)
        seed_demo(platform)
        admin = platform.one("SELECT * FROM users WHERE email='admin@demo.example'")
        print(json.dumps(platform.analytics(admin), ensure_ascii=False, indent=2))
        platform.close()
    elif command == "init":
        platform = Platform(args.db)
        print(f"Database ready at {args.db}")
        print("Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)")
        platform.close()


if __name__ == "__main__":
    main()
