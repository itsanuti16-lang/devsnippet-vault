export const starterSnippets = [
  {
    id: '1',
    title: 'React useEffect Interval with Cleanup',
    language: 'javascript',
    tags: ['react', 'hooks'],
    notes: 'Always clear intervals to prevent memory leaks on unmount.',
    code: `useEffect(() => {
  const id = setInterval(() => {
    fetchData();
  }, 5000);

  return () => clearInterval(id);
}, []);`,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'C++ Fast I/O Template',
    language: 'cpp',
    tags: ['cp', 'template'],
    notes: 'Standard setup for competitive programming.',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Solve here
    return 0;
}`,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Spring Boot Basic REST Controller',
    language: 'java',
    tags: ['spring-boot', 'api'],
    notes: 'Minimal GET endpoint returning JSON.',
    code: `@RestController
@RequestMapping("/api/health")
public class HealthController {

    @GetMapping
    public Map<String, String> check() {
        return Map.of("status", "UP");
    }
}`,
    createdAt: new Date().toISOString(),
  },
];