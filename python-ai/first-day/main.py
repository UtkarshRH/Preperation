import requests

def get_repo_count(username: str) -> int:
    url = f"https://api.github.com/users/{username}"
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    return response.json()["public_repos"]


def main():
    name = input("Enter a GitHub username: ").strip()
    try:
        count = get_repo_count(name)
        print(f"{name} has {count} public repositories.")
    except requests.HTTPError:
        print("User not found.")
    except requests.RequestException as e:
        print(f"Network problem: {e}")


if __name__ == "__main__":
    main()